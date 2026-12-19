/**
 * Free search orchestrator. Handles routing, fallback, cooldowns, quality
 * gates, result caching, multi-engine merging and engine diagnostics.
 */
import { ALL_ENGINE_IDS, ENGINE_BY_ID } from "../engines/catalog.js";
import {
  uniqueSources, cleanSnippet, acceptLanguageFor, setActiveAcceptLanguage,
  setActiveOutputLanguage, outputLanguage, configLanguage, parseTimeRange,
  isFirecrawlKeylessBlocked,
} from "../engines/shared.js";
import { searchBing } from "../engines/bing.js";
import { searchDdgHtml } from "../engines/ddg.js";
import { searchDdgLite } from "../engines/ddg-lite.js";
import { searchSearxng } from "../engines/searxng.js";
import { searchDegoog } from "../engines/degoog.js";
import { searchAnysearch } from "../engines/anysearch.js";
import { searchExa } from "../engines/exa.js";
import { searchTavily } from "../engines/tavily.js";
import { searchKeenable } from "../engines/keenable.js";
import { searchFirecrawl } from "../engines/firecrawl.js";
import { searchParallel } from "../engines/parallel.js";
import { searchYoucom } from "../engines/you.js";
import { searchAgy, agyAvailable } from "../engines/agy.js";
import { SERP_ENGINE_IDS, searchSerpEngine } from "../engines/serp.js";
import { setActiveBlockedDomains, applyBlockedFilterToResult, normalizeDomainList } from "../domain_filter.js";
import { setActiveSearchProxy } from "../proxy_fetch.js";
import { createEngineRuntime, ENGINE_CONCURRENCY_LIMIT, SERP_CONCURRENCY_LIMIT } from "../engine_runtime.js";
import { createCooldownStore, cooldownDelayFor } from "../cooldown.js";
import { assessResultQuality } from "../result_quality.js";
import { dedupeNearDuplicates } from "../dedupe.js";
import { sanitizeSearchResult, sanitizeSource, sanitizeError } from "../safe_text.js";
import { normalizeUrlForDedupe } from "../url_norm.js";
import { classifyFailure, FAILURE_CLASS_LABELS } from "./classify.js";
import {
  routeEngines, chainForPreference, enabledEnginesInOrder, normalizeEnabledEngines,
  normalizeFallbackOrder, domainOf, rankMergedResults,
} from "./routing.js";

const CACHE_MAX_ENTRIES = 120;
const DAY_MS = 86_400_000;

function clampInt(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(Math.max(Math.round(n), min), max);
}

function isSerpEngine(id) {
  return SERP_ENGINE_IDS.includes(id);
}

export function createSearchService({
  getConfig,
  logger = console,
  cooldownPath = null,
  now = Date.now,
  overrideRunners = {},
} = {}) {
  const cooldowns = createCooldownStore({ statePath: cooldownPath, logger, now });
  const runtime = createEngineRuntime({ now });
  const cache = new Map();
  const stats = new Map();
  const localCooldownUntil = new Map();

  const defaultRunners = {
    bing: ({ query, maxResults, cfg, signal }) => searchBing(query, maxResults, cfg, signal),
    ddg: ({ query, maxResults, cfg, timeRange, signal }) =>
      searchDdgHtml(query, maxResults, { ...cfg, timeRange }, signal),
    "ddg-lite": ({ query, maxResults, cfg, timeRange, signal }) =>
      searchDdgLite(query, maxResults, { ...cfg, timeRange }, signal),
    searxng: ({ query, maxResults, cfg, timeRange, signal }) =>
      searchSearxng(query, maxResults, { ...cfg, timeRange }, signal),
    degoog: ({ query, maxResults, cfg, timeRange, signal }) =>
      searchDegoog(query, maxResults, { ...cfg, timeRange, lang: cfg.lang }, signal),
    anysearch: ({ query, maxResults, signal }) => searchAnysearch(query, maxResults, signal),
    exa: ({ query, maxResults, timeRange, signal }) => searchExa(query, maxResults, timeRange, signal),
    tavily: ({ query, maxResults, timeRange, signal }) => searchTavily(query, maxResults, timeRange, signal),
    keenable: ({ query, maxResults, timeRange, signal }) => searchKeenable(query, maxResults, timeRange, signal),
    firecrawl: ({ query, maxResults, timeRange, signal }) => {
      if (isFirecrawlKeylessBlocked(now())) {
        throw new Error("Firecrawl anonymous tier is blocked from this network (bot-wall)");
      }
      return searchFirecrawl(query, maxResults, timeRange, signal);
    },
    parallel: ({ query, maxResults, timeRange, signal }) => searchParallel(query, maxResults, timeRange, signal),
    you: ({ query, maxResults, signal }) => searchYoucom(query, maxResults, signal),
    agy: ({ query, maxResults, signal }) => {
      if (typeof overrideRunners.agy !== "function" && !agyAvailable()) {
        throw new Error("Antigravity CLI is not installed (set AGY_BIN or install Antigravity)");
      }
      return searchAgy(query, maxResults, { signal });
    },
    ...Object.fromEntries(
      SERP_ENGINE_IDS.map((id) => [
        id,
        ({ query, maxResults, timeRange, signal }) =>
          searchSerpEngine(id, query, { maxResults, timeRange, signal }),
      ])
    ),
    ...overrideRunners,
  };

  const runners = defaultRunners;

  function resolvedConfig() {
    const raw = typeof getConfig === "function" ? getConfig() : {};
    return raw && typeof raw === "object" ? raw : {};
  }

  function isCooling(engine) {
    const local = localCooldownUntil.get(engine) ?? 0;
    return local > now() || cooldowns.isCooling(engine);
  }

  function remainingCooldown(engine) {
    const localUntil = localCooldownUntil.get(engine) ?? 0;
    return Math.max(Math.max(0, localUntil - now()), cooldowns.remaining(engine));
  }

  function cooldownReason(engine) {
    return cooldowns.reasonFor(engine) || "";
  }

  function setCooldown(engine, delay, { reason = "", cls = "" } = {}) {
    if (!Number.isFinite(delay) || delay <= 0) return;
    cooldowns.set(engine, delay, { reason, cls });
  }

  function clearCooldown(engine) {
    localCooldownUntil.delete(engine);
    cooldowns.clear(engine);
  }

  function clearAllCooldowns() {
    localCooldownUntil.clear();
    cooldowns.clearAll();
  }

  function recordStat(engine, patch) {
    const prev = stats.get(engine) ?? { ok: 0, fail: 0, lastMs: 0, lastError: "", lastAt: 0, lastCount: 0 };
    stats.set(engine, { ...prev, ...patch, lastAt: now() });
  }

  function cacheKeyFor(request, cfg, preferred, timeRange) {
    const key = {
      q: String(request.query ?? "").trim(),
      n: request.maxResults ?? null,
      range: timeRange ?? "",
      mode: preferred,
      engines: request.engines ?? null,
      enabled: normalizeEnabledEngines(cfg.enabledEngines).slice().sort(),
      order: normalizeFallbackOrder(cfg.fallbackOrder),
      lang: cfg.lang ?? "zh",
      market: cfg.bingMarket ?? "",
      safe: cfg.safeSearch ?? "off",
      blocked: normalizeDomainList(cfg.blockedDomains),
      pools: [cfg.zhPool ?? null, cfg.enPool ?? null],
      multi: [cfg.multiMaxEngines ?? null, cfg.multiMinSources ?? null],
      instances: [cfg.searxngInstances ?? null, cfg.degoogInstances ?? null],
    };
    return JSON.stringify(key);
  }

  function cacheGet(key, ttlMs) {
    const hit = cache.get(key);
    if (!hit) return null;
    // The configured TTL can shrink after an entry was written; validity is
    // checked against the current window, not only the original expiry.
    if (!Number.isFinite(ttlMs) || ttlMs <= 0 || hit.expiresAt <= now() || now() - hit.createdAt >= ttlMs) {
      cache.delete(key);
      return null;
    }
    cache.delete(key);
    cache.set(key, hit);
    return hit.value;
  }

  function cacheSet(key, value, ttlMs) {
    const stamp = now();
    cache.set(key, { value, createdAt: stamp, expiresAt: stamp + ttlMs });
    while (cache.size > CACHE_MAX_ENTRIES) {
      const oldest = cache.keys().next().value;
      if (oldest === undefined) break;
      cache.delete(oldest);
    }
  }

  function clearCache() {
    cache.clear();
  }

  let cachePolicyDisabled = false;

  /**
   * Lifecycle hook called on settings changes (and before each search).
   * A disabled policy clears old responses; re-enabling clears again so a
   * response cached before the disabled period can never be served after it,
   * even when no search happened while caching was off.
   */
  function syncCachePolicy(cfg = resolvedConfig()) {
    const ttlMs = clampInt(cfg?.cacheTtl, 0, 60, 5) * 60_000;
    const enabled = cfg?.cache !== false && ttlMs > 0;
    if (!enabled) {
      cache.clear();
      cachePolicyDisabled = true;
    } else if (cachePolicyDisabled) {
      cache.clear();
      cachePolicyDisabled = false;
    }
    return enabled;
  }

  function setRuntimeGlobals(cfg) {
    setActiveBlockedDomains(cfg.blockedDomains ?? []);
    setActiveSearchProxy(cfg.searchProxy ?? "");
    setActiveAcceptLanguage(acceptLanguageFor(cfg));
    setActiveOutputLanguage(outputLanguage(configLanguage(cfg)));
  }

  async function runEngine(engine, args) {
    const runner = runners[engine];
    if (typeof runner !== "function") throw new Error(`unknown search engine: ${engine}`);
    const concurrency = isSerpEngine(engine) ? SERP_CONCURRENCY_LIMIT : ENGINE_CONCURRENCY_LIMIT;
    return await runtime.run(engine, concurrency, () => runner(args), { signal: args.signal });
  }

  async function testEngine(engine, query = "DeepSeek Harness", timeRangeInput = undefined, maxResults = 3) {
    if (!ALL_ENGINE_IDS.includes(engine)) return { ok: false, engine, error: `unknown engine: ${engine}` };
    const cfg = resolvedConfig();
    setRuntimeGlobals(cfg);
    const timeRange = parseTimeRange(timeRangeInput);
    const startedAt = now();
    try {
      const result = sanitizeSearchResult(await runEngine(engine, {
        query: String(query || "DeepSeek Harness").trim(),
        maxResults: clampInt(maxResults, 1, 10, 3),
        cfg,
        timeRange,
        rawTimeRange: timeRangeInput,
        signal: AbortSignal.timeout(25_000),
      }));
      const sources = uniqueSources(result.sources ?? [], clampInt(maxResults, 1, 10, 3));
      recordStat(engine, { ok: (stats.get(engine)?.ok ?? 0) + 1, lastMs: now() - startedAt, lastError: "", lastCount: sources.length });
      return {
        ok: true,
        engine,
        count: sources.length,
        ms: now() - startedAt,
        sample: sources[0]?.title ?? sources[0]?.url ?? "",
        ...(sources.length === 0 ? { error: "returned 0 results" } : {}),
      };
    } catch (error) {
      const failure = classifyFailure(error);
      recordStat(engine, { fail: (stats.get(engine)?.fail ?? 0) + 1, lastMs: now() - startedAt, lastError: failure.message });
      return { ok: false, engine, error: failure.message, class: failure.class, ms: now() - startedAt };
    }
  }

  async function runTest({ engines = null, query = "DeepSeek Harness", timeRange = undefined } = {}) {
    const cfg = resolvedConfig();
    const requested = Array.isArray(engines) && engines.length > 0 ? engines : enabledEnginesInOrder(cfg);
    const list = [...new Set(requested)].filter((id) => ALL_ENGINE_IDS.includes(id));
    const results = new Array(list.length);
    let next = 0;
    const worker = async () => {
      while (next < list.length) {
        const index = next++;
        results[index] = await testEngine(list[index], query, timeRange);
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, list.length) }, () => worker()));
    return { results, tested: results.length, ok: results.filter((r) => r.ok && r.count > 0).length };
  }

  async function multiSearch({ query, maxResults, timeRange: rawTimeRange, engines = null, signal, cfg: cfgOverride = null } = {}) {
    const cfg = cfgOverride ?? resolvedConfig();
    setRuntimeGlobals(cfg);
    const text = String(query ?? "").trim();
    if (!text) throw new Error("query is required");
    const timeRange = parseTimeRange(rawTimeRange);
    const limit = clampInt(maxResults, 1, 100, clampInt(cfg.multiMaxResults, 1, 100, 20));
    const enabled = new Set(enabledEnginesInOrder(cfg));
    let candidates;
    if (Array.isArray(engines) && engines.length > 0) {
      candidates = [...new Set(engines)].filter((id) => ALL_ENGINE_IDS.includes(id) && enabled.has(id) && runners[id]);
    } else {
      candidates = routeEngines(text, cfg, { timeRange: Boolean(timeRange) }).filter((id) => runners[id]);
    }
    const degoogReady = Array.isArray(cfg.degoogInstances) && cfg.degoogInstances.some((v) => String(v ?? "").trim() !== "");
    candidates = candidates.filter((id) => {
      if (id === "degoog" && !degoogReady) return false;
      if (id === "agy" && !agyAvailable() && typeof overrideRunners.agy !== "function") return false;
      return true;
    });
    // Missing or 0 means "no extra cap" (all routed candidates); positive
    // values are bounded to the engine catalog size.
    const requestedMax = Number(cfg.multiMaxEngines);
    const maxEngines = Number.isFinite(requestedMax) && requestedMax > 0
      ? clampInt(requestedMax, 1, 18, 18)
      : candidates.length;
    candidates = candidates.slice(0, maxEngines);
    if (candidates.length === 0) throw new Error("no enabled search engines are available for multi search");
    const minSources = clampInt(cfg.multiMinSources, 1, 10, 1);
    const budgetMs = clampInt(cfg.searchBudgetMs, 1000, 120000, 30000);
    const deadline = now() + budgetMs;
    const controller = new AbortController();
    const onAbort = () => controller.abort(signal?.reason);
    if (signal?.aborted) controller.abort(signal.reason);
    else signal?.addEventListener("abort", onAbort, { once: true });
    const timer = setTimeout(() => controller.abort(new Error("multi search budget exceeded")), budgetMs);
    const startedAt = now();
    const failures = [];
    const attempts = [];
    const succeeded = [];
    let nextIndex = 0;
    const worker = async () => {
      while (nextIndex < candidates.length) {
        const engine = candidates[nextIndex++];
        const remaining = deadline - now();
        if (remaining <= 0) return;
        const effSignal = AbortSignal.any([controller.signal, AbortSignal.timeout(remaining)]);
        attempts.push(engine);
        try {
          const raw = await runEngine(engine, { query: text, maxResults: Math.min(limit, 20), cfg, timeRange, rawTimeRange, signal: effSignal });
          const result = sanitizeSearchResult(applyBlockedFilterToResult(raw));
          if ((result.sources ?? []).length > 0) {
            succeeded.push({ engine, result });
            recordStat(engine, { ok: (stats.get(engine)?.ok ?? 0) + 1, lastError: "", lastCount: result.sources.length });
          } else {
            failures.push(`${engine}: returned 0 results`);
            recordStat(engine, { fail: (stats.get(engine)?.fail ?? 0) + 1, lastError: "returned 0 results" });
          }
        } catch (error) {
          const failure = classifyFailure(error);
          failures.push(`${engine}: ${failure.message}`);
          recordStat(engine, { fail: (stats.get(engine)?.fail ?? 0) + 1, lastError: failure.message });
        }
      }
    };
    try {
      const workers = Array.from({ length: Math.min(candidates.length, Math.max(1, maxEngines)) }, () => worker());
      await Promise.allSettled(workers);
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
    }
    if (signal?.aborted) throw new Error("search aborted");
    if (succeeded.length === 0) {
      const detail = failures.slice(0, 5).join("; ") || "all engines timed out";
      throw new Error(`all multi-search engines failed (${detail})`);
    }
    const merged = new Map();
    let order = 0;
    for (const { engine, result } of succeeded) {
      for (const source of result.sources ?? []) {
        if (!source?.url) continue;
        const key = normalizeUrlForDedupe(source.url) || source.url;
        const existing = merged.get(key);
        if (existing) {
          if (!existing.seenIn.includes(engine)) existing.seenIn.push(engine);
          if (!existing.snippet && source.snippet) existing.snippet = source.snippet;
          if (!existing.publishedAt && source.publishedAt) existing.publishedAt = source.publishedAt;
          continue;
        }
        merged.set(key, {
          ...source,
          order: order++,
          domain: domainOf(source.url),
          seenIn: [engine],
          corroboration: 1,
        });
      }
    }
    const ranked = rankMergedResults([...merged.values()], { appliesFreshness: Boolean(timeRange) });
    const sources = ranked.slice(0, limit).map(({ order: _o, domain: _d, corroboration: _c, ...source }) => ({
      ...sanitizeSource(source),
      engines: source.seenIn,
    }));
    const enginesUsed = succeeded.map(({ engine }) => engine);
    const note = failures.length > 0
      ? `Note: merged ${sources.length} source(s) from ${enginesUsed.length} engine(s) (${enginesUsed.join(", ")}); skipped ${failures.length} failed engine(s).`
      : undefined;
    return {
      content: note,
      sources,
      truncated: false,
      provider: "multi",
      engine: "multi",
      enginesUsed,
      meta: {
        engineUsed: "multi",
        latencyMs: now() - startedAt,
        resultCount: sources.length,
        enginesUsed,
        targetSources: minSources,
        achievedSources: enginesUsed.length,
        failures: failures.slice(0, 5),
        fallbackChain: attempts,
        ...(failures.length > 0 ? { degraded: true } : {}),
      },
    };
  }

  async function searchOnce(request = {}, signal, options = {}) {
    const cfg = options.cfg ?? resolvedConfig();
    const query = String(request?.query ?? "").trim();
    if (!query) throw new Error("query is required");
    setRuntimeGlobals(cfg);
    const requestedEngine = typeof request.engine === "string" && (ALL_ENGINE_IDS.includes(request.engine) || request.engine === "auto" || request.engine === "multi")
      ? request.engine
      : "";
    const preferred = requestedEngine || (ALL_ENGINE_IDS.includes(cfg.provider) || cfg.provider === "multi" || cfg.provider === "auto" ? cfg.provider : "auto");
    const timeRange = parseTimeRange(request.timeRange);
    const timeLabel = typeof request.timeRange === "string"
      ? request.timeRange
      : String(timeRange?.days ?? timeRange?.after ?? "");
    const maxResults = clampInt(request.maxResults, 1, 100, 8);
    const cacheTtlMs = clampInt(cfg.cacheTtl, 0, 60, 5) * 60_000;
    const configCacheEnabled = syncCachePolicy(cfg);
    const cacheEnabled = configCacheEnabled && options.useCache !== false;
    const key = cacheEnabled ? cacheKeyFor(request, cfg, preferred, timeLabel) : null;
    if (key !== null) {
      const hit = cacheGet(key, cacheTtlMs);
      if (hit !== null) {
        if (signal?.aborted) throw new Error("search aborted");
        return { ...hit, _cache: "hit" };
      }
    }
    const startedAt = now();
    if (preferred === "multi" && !Array.isArray(request.engines)) {
      try {
        const multi = await multiSearch({ query, maxResults, timeRange: request.timeRange, signal, cfg });
        const { sources: withEngines, ...rest } = multi;
        const sources = withEngines.map(({ engines: _engines, ...source }) => source);
        const out = { ...rest, sources };
        if (key !== null) cacheSet(key, out, cacheTtlMs);
        return { ...out, _cache: "miss" };
      } catch (error) {
        logger?.warn?.(`easy-search: multi mode failed, falling back to single-engine chain (${error?.message ?? error})`);
      }
    }
    const built = chainForPreference(preferred, query, cfg, { timeRange: Boolean(timeRange) });
    let chain = built.chain.filter((id) => runners[id] && !isCooling(id));
    if (chain.length === 0) {
      const allCooling = built.chain.length > 0;
      throw new Error(allCooling ? "all enabled search engines are cooling down" : "all search engines are disabled");
    }
    const deadline = now() + clampInt(cfg.searchBudgetMs, 1000, 120000, 30000);
    const attempts = [];
    const failures = [];
    const retried = new Set();
    let lastError = null;
    let lowQuality = null;
    for (let i = 0; i < chain.length; i++) {
      const engine = chain[i];
      const remaining = deadline - now();
      if (remaining <= 0) {
        if (lowQuality) break;
        throw new Error(`search timed out after ${Math.round((now() - startedAt) / 1000)}s`);
      }
      const effSignal = AbortSignal.any([
        ...(signal !== undefined ? [signal] : []),
        AbortSignal.timeout(remaining),
      ]);
      attempts.push(engine);
      try {
        const raw = await runEngine(engine, {
          query, maxResults, cfg, timeRange, rawTimeRange: request.timeRange, signal: effSignal,
        });
        let result = sanitizeSearchResult(applyBlockedFilterToResult(raw));
        if (!Array.isArray(result.sources)) result.sources = [];
        result.sources = result.sources.map((s) => (
          s.snippet ? { ...s, snippet: cleanSnippet(s.snippet, 400) } : s
        ));
        if (result.sources.length > 0) {
          result.sources = dedupeNearDuplicates(result.sources);
          const quality = assessResultQuality({ query, sources: result.sources });
          if (quality.lowConfidence && i + 1 < chain.length) {
            failures.push(`${engine} [low-confidence] (${quality.reasons.join(", ")})`);
            lastError = new Error(`engine "${engine}" returned low-confidence results`);
            if (!lowQuality || quality.score > lowQuality.quality.score) lowQuality = { engine, result, quality };
            continue;
          }
          clearCooldown(engine);
          recordStat(engine, {
            ok: (stats.get(engine)?.ok ?? 0) + 1, lastMs: now() - startedAt, lastError: "", lastCount: result.sources.length,
          });
          result.sources = result.sources.slice(0, maxResults);
          result.truncated = raw.truncated === true || result.sources.length < (raw.sources ?? []).length;
          if (engine !== preferred && preferred !== "auto" && preferred !== "multi") {
            const reason = built.reason === "time-filter"
              ? `${preferred} does not support time filtering (timeRange=${timeLabel})`
              : built.reason === "disabled"
                ? `${preferred} is disabled`
                : `${preferred} unavailable or failed`;
            const note = `Note: ${reason}, using ${engine}.`;
            result.content = result.content ? `${result.content} ${note}` : note;
          }
          if (quality.lowConfidence) {
            const note = `Note: low-confidence results (${quality.reasons.join(", ")}).`;
            result.content = result.content ? `${result.content} ${note}` : note;
          }
          const out = {
            ...result,
            provider: engine,
            engine,
            meta: {
              engineUsed: engine,
              latencyMs: now() - startedAt,
              resultCount: result.sources.length,
              degraded: failures.length > 0 || quality.lowConfidence,
              fallbackChain: attempts,
              ...(failures.length ? { failures: failures.slice(0, 5) } : {}),
              quality: { level: quality.level, reasons: quality.reasons },
            },
          };
          if (key !== null && !quality.lowConfidence) {
            const ttl = engine !== preferred && preferred !== "auto" ? Math.max(cacheTtlMs / 5, 1000) : cacheTtlMs;
            cacheSet(key, out, ttl);
          }
          return { ...out, _cache: "miss" };
        }
        lastError = new Error(`engine "${engine}" returned 0 results`);
        failures.push(`${engine} [invalid-response] (returned 0 results)`);
        recordStat(engine, { fail: (stats.get(engine)?.fail ?? 0) + 1, lastError: lastError.message });
      } catch (error) {
        lastError = sanitizeError(error);
        if (signal?.aborted) throw new Error("search aborted");
        if (now() >= deadline) {
          if (lowQuality) break;
          throw new Error(`search timed out after ${Math.round((now() - startedAt) / 1000)}s`);
        }
        const failure = classifyFailure(error);
        failures.push(`${engine} [${failure.class}] (${failure.message})`);
        recordStat(engine, { fail: (stats.get(engine)?.fail ?? 0) + 1, lastError: failure.message });
        const delay = cooldownDelayFor(failure.class, failure.message);
        if (delay !== null) setCooldown(engine, delay, { reason: failure.message, cls: failure.class });
        if (failure.class === "transient" && !failure.rateLimited && !retried.has(engine) && i + 1 < chain.length) {
          retried.add(engine);
          chain.splice(i + 1, 0, engine);
        }
      }
    }
    if (lowQuality) {
      const { engine, result, quality } = lowQuality;
      clearCooldown(engine);
      recordStat(engine, {
        ok: (stats.get(engine)?.ok ?? 0) + 1, lastMs: now() - startedAt, lastError: "", lastCount: result.sources.length,
      });
      const note = `Note: low-confidence results (${quality.reasons.join(", ")}).`;
      const out = {
        ...result,
        sources: result.sources.slice(0, maxResults),
        content: result.content ? `${result.content} ${note}` : note,
        provider: engine,
        engine,
        meta: {
          engineUsed: engine,
          latencyMs: now() - startedAt,
          resultCount: Math.min(result.sources.length, maxResults),
          degraded: true,
          fallbackChain: attempts,
          failures: failures.slice(0, 5),
          quality: { level: quality.level, reasons: quality.reasons },
        },
      };
      return { ...out, _cache: "miss" };
    }
    const message = lastError?.message ?? "all search engines failed";
    throw new Error(message);
  }

  /** DSH ctx.web search-provider face (strict WebSearchResult output). */
  async function search(request, signal) {
    const result = await searchOnce({
      query: request?.query,
      maxResults: request?.maxResults,
    }, signal);
    const sources = (result.sources ?? []).slice(0, request?.maxResults ?? 100).map((source) => sanitizeSource(source));
    return {
      ...(typeof result.content === "string" && result.content.trim() ? { content: result.content } : {}),
      sources,
      truncated: result.truncated === true,
    };
  }

  function diagnostics(cfg = resolvedConfig()) {
    const enabled = new Set(normalizeEnabledEngines(cfg.enabledEngines));
    return ALL_ENGINE_IDS.map((id) => {
      const meta = ENGINE_BY_ID[id];
      const stat = stats.get(id) ?? null;
      const cooling = isCooling(id);
      return {
        id,
        label: meta.label,
        labelZh: meta.labelZh,
        group: meta.group,
        time: meta.time,
        setup: meta.setup ?? null,
        enabled: enabled.has(id),
        cooling,
        remainingMs: cooling ? remainingCooldown(id) : 0,
        cooldownReason: cooling ? cooldownReason(id) : "",
        stats: stat,
        cooldown: cooling ? { remainingMs: remainingCooldown(id), reason: cooldownReason(id) } : null,
      };
    });
  }

  return {
    engineIds: ALL_ENGINE_IDS,
    search,
    searchOnce,
    multiSearch,
    testEngine,
    runTest,
    diagnostics,
    clearCache,
    syncCachePolicy,
    clearCooldown,
    clearAllCooldowns,
    isCooling,
    remainingCooldown,
    cacheSize: () => cache.size,
  };
}
