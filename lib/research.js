/**
 * Free research tools: `research` (multi-engine search + page fetching +
 * evidence pack) and `cache_search` (full-text search over cached pages).
 * No model reranking, paid APIs or API keys are used.
 */
import { defineTool } from "@deepseek-ai/dsh-tools";
import { getFresh, put as cachePut, search as cacheSearch } from "./cache.js";
import { htmlToText } from "./http_util.js";
import { extractMainHtml } from "./html_extract.js";
import { assessEvidenceQuality } from "./quality.js";
import { promptLanguageOf, toolDescription, toolParam, localizedEffect } from "./prompt_i18n.js";
import { cleanSnippet, stripTags } from "./engines/shared.js";
import { sanitizeSource, stripLoneSurrogates, truncateText } from "./safe_text.js";
import { domainOf, rankMergedResults } from "./core/routing.js";

const CACHE_MAX_AGE_MS = 7 * 24 * 3600 * 1000;
const MAX_DOC_CHARS = 8000;
const MAX_CANDIDATES = 12;
const MAX_BUDGET_MS = 60_000;

export function estimateTokens(text) {
  const value = String(text ?? "");
  if (!value) return 0;
  const cjk = (value.match(/[\u4e00-\u9fff\u3040-\u30ff]/g) || []).length;
  return Math.ceil(cjk / 1.5 + (value.length - cjk) / 4);
}

function clampDepth(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 3;
  return Math.min(Math.max(Math.round(n), 1), 5);
}

function pageText(result) {
  const body = result?.body;
  if (!body || typeof body.content !== "string") return "";
  let text = body.content;
  if (body.kind === "html") {
    text = extractMainHtml(text) ?? htmlToText(text);
  }
  return stripLoneSurrogates(text).replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}

function candidateScore(source, index) {
  const hits = Array.isArray(source.engines) ? source.engines.length : 0;
  const snippetLen = String(source.snippet ?? "").length;
  return hits * 6 + Math.min(snippetLen, 300) / 100 - index * 0.05;
}

function pickCandidates(sources, depth) {
  const ranked = sources
    .map((source, index) => ({ source, index, score: candidateScore(source, index) }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.source);
  // Prefer domain diversity among the first half, then fill by score.
  const chosen = [];
  const seenDomains = new Map();
  for (const source of ranked) {
    const domain = domainOf(source.url);
    const count = seenDomains.get(domain) ?? 0;
    if (count < 1) {
      chosen.push(source);
      seenDomains.set(domain, count + 1);
    }
    if (chosen.length >= Math.max(depth * 2, 4)) break;
  }
  for (const source of ranked) {
    if (chosen.length >= Math.min(MAX_CANDIDATES, Math.max(depth * 2, 4))) break;
    if (!chosen.includes(source)) chosen.push(source);
  }
  return chosen.slice(0, Math.min(MAX_CANDIDATES, Math.max(depth * 2, 4)));
}

function sourceRecord(source) {
  const base = sanitizeSource(source);
  const out = { url: base.url };
  if (base.title) out.title = base.title;
  if (base.snippet) out.snippet = cleanSnippet(base.snippet, 360);
  if (base.publishedAt) out.publishedAt = base.publishedAt;
  if (Array.isArray(source.engines) && source.engines.length > 0) out.engines = [...new Set(source.engines)];
  return out;
}

function documentRecord({ source, text, tier, cached, cachedAt, truncated, now }) {
  const content = truncateText(text, MAX_DOC_CHARS);
  return {
    url: source.url,
    title: source.title || source.url,
    kind: "text",
    tier,
    cached: cached === true,
    engine_hits: Array.isArray(source.engines) ? [...source.engines] : [],
    published: source.publishedAt || "",
    fetched_at: cached ? new Date(cachedAt).toISOString() : new Date(now).toISOString(),
    truncated: truncated || content.length < text.length,
    content,
  };
}

/**
 * Create the research executor used by the tool and tests.
 */
export async function runResearch({
  question,
  depth = 3,
  timeRange = undefined,
  multiSearch,
  fetchPage,
  signal,
  now = () => Date.now(),
} = {}) {
  const query = String(question ?? "").trim();
  if (!query) throw new Error("question is required");
  const count = clampDepth(depth);
  const notes = [];
  const startedAt = now();
  let sources = [];
  let enginesUsed = [];
  try {
    const merged = await multiSearch({ query, maxResults: MAX_CANDIDATES, timeRange, signal });
    sources = (merged.sources ?? []).map(sourceRecord);
    enginesUsed = Array.isArray(merged.enginesUsed) ? merged.enginesUsed : [];
    if (merged.meta?.failures?.length) notes.push(`partial search: ${merged.meta.failures.slice(0, 3).join("; ")}`);
  } catch (error) {
    notes.push(`search failed: ${error?.message ?? String(error)}`);
  }
  const candidates = pickCandidates(sources, count);
  const documents = [];
  const deadline = startedAt + MAX_BUDGET_MS;
  if (typeof fetchPage !== "function") notes.push("fetch layer unavailable: snippets only");
  else {
    for (const source of candidates) {
      if (documents.length >= count) break;
      if (signal?.aborted) {
        notes.push("budget_exhausted: caller aborted");
        break;
      }
      if (now() >= deadline) {
        notes.push("deadline_hit: fetch budget exhausted");
        break;
      }
      const cached = getFresh(source.url, CACHE_MAX_AGE_MS);
      if (cached && String(cached.content ?? "").trim().length >= 200) {
        documents.push(documentRecord({
          source, text: cached.content, tier: "cache", cached: true, cachedAt: cached.fetched_at, now: now(),
        }));
        continue;
      }
      try {
        const remaining = Math.max(1000, deadline - now());
        const fetched = await fetchPage(source.url, AbortSignal.any([
          ...(signal ? [signal] : []),
          AbortSignal.timeout(remaining),
        ]));
        const text = pageText(fetched);
        const status = Number(fetched?.statusCode ?? 0);
        if (text.length < 120) {
          notes.push(`fetch short or empty (${status || "?"}): ${source.url}`);
          continue;
        }
        if (status >= 200 && status < 400) cachePut(source.url, source.title || "", text);
        documents.push(documentRecord({
          source,
          text,
          tier: "web.fetch",
          truncated: fetched?.truncated === true || text.length > MAX_DOC_CHARS,
          now: now(),
        }));
      } catch (error) {
        notes.push(`fetch failed: ${source.url} (${error?.message ?? String(error)})`);
      }
    }
  }
  if (documents.length === 0) notes.push("no fetched bodies: result uses snippets only");
  const quality = assessEvidenceQuality({ sources, documents: documents.map((doc) => ({ ...doc, text: doc.content })), notes });
  const estimatedTokens = estimateTokens(JSON.stringify({ sources, documents }));
  return {
    question: query,
    engines: enginesUsed.join(", "),
    estimatedTokens,
    sources,
    documents,
    notes,
    quality,
  };
}

const SOURCE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    url: { type: "string" },
    title: { type: "string" },
    snippet: { type: "string" },
    publishedAt: { type: "string" },
    engines: { type: "array", items: { type: "string" } },
  },
};

const DOCUMENT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    url: { type: "string" },
    title: { type: "string" },
    kind: { type: "string" },
    tier: { type: "string" },
    cached: { type: "boolean" },
    engine_hits: { type: "array", items: { type: "string" } },
    published: { type: "string" },
    fetched_at: { type: "string" },
    truncated: { type: "boolean" },
    content: { type: "string" },
  },
};

export const RESEARCH_OUTPUT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    question: { type: "string" },
    engines: { type: "string" },
    estimatedTokens: { type: "number" },
    sources: { type: "array", items: SOURCE_SCHEMA },
    documents: { type: "array", items: DOCUMENT_SCHEMA },
    notes: { type: "array", items: { type: "string" } },
    quality: {
      type: "object",
      additionalProperties: false,
      properties: {
        level: { type: "string" },
        cap: { type: "string" },
        sources: { type: "number" },
        domains: { type: "number" },
        dated: { type: "number" },
        fetched: { type: "number" },
        note: { type: "string" },
      },
    },
  },
};

function renderResearch(value) {
  const src = value.sources.map((s, i) =>
    `- [${i + 1}] ${s.title || s.url} — ${s.url}${s.publishedAt ? ` _(${s.publishedAt})_` : ""}${s.engines?.length ? ` [${s.engines.join(", ")}]` : ""}${s.snippet ? `\n      ${s.snippet}` : ""}`
  ).join("\n");
  const docs = value.documents.map((d) => {
    const meta = [
      `tier: ${d.tier}${d.cached ? " (cache)" : ""}`,
      `engines: ${d.engine_hits.join(", ") || "—"}`,
      `published: ${d.published || "—"}`,
      `fetched: ${d.fetched_at}`,
    ].join(" · ");
    return `### ${d.title || d.url}${d.truncated ? " _(truncated)_" : ""}\n[${d.url}]\n_${meta}_\n\n${d.content}`;
  }).join("\n\n");
  const notes = value.notes.length ? `\n\nNotes:\n${value.notes.map((n) => `- ${n}`).join("\n")}` : "";
  const q = value.quality;
  return (
    `# Research: ${value.question}\n` +
    `_engines: ${value.engines || "—"} · sources: ${value.sources.length} · fetched: ${value.documents.length} · ~${value.estimatedTokens} tokens_\n` +
    `_evidence: ${q.level} — ${q.note}_\n\n` +
    `## Sources\n${src || "No results."}\n\n` +
    `## Fetched documents\n${docs || "No fetched documents."}${notes}`
  );
}

export function registerResearchTools(ctx, {
  getConfig = () => ({}),
  ns,
  isToolDisabled = () => false,
  registerTool = (sctx, definition) => sctx.tools.register(definition),
  multiSearch = null,
  fetchPage = null,
  wrapUntrustedBlock = (text) => text,
  logger = console,
} = {}) {
  ctx.inject(["tools"], (sctx) => {
    localizedEffect(sctx, {
      label: "easy-search: research tool",
      ns,
      getLang: () => promptLanguageOf(getConfig()),
      getEnabled: () => !(isToolDisabled("research") && isToolDisabled("cache_search")),
      register: (lang) => {
        const disposers = [];
        if (!isToolDisabled("research") && typeof multiSearch === "function") {
          disposers.push(registerTool(sctx, defineTool({
            name: "research",
            description: toolDescription(lang, "research"),
            parameters: {
              question: { type: "string", description: toolParam(lang, "research", "question") },
              depth: { type: "number", description: toolParam(lang, "research", "depth") },
              timeRange: { type: "string", description: toolParam(lang, "research", "timeRange") },
            },
            output: {
              schema: RESEARCH_OUTPUT_SCHEMA,
              render(_args, value) {
                return [{ type: "text", text: wrapUntrustedBlock(renderResearch(value)) }];
              },
            },
            async execute(args, exec) {
              return await runResearch({
                question: args?.question,
                depth: args?.depth,
                timeRange: args?.timeRange,
                multiSearch,
                fetchPage,
                signal: exec?.signal,
              });
            },
          })));
        }
        if (!isToolDisabled("cache_search")) {
          disposers.push(registerTool(sctx, defineTool({
            name: "cache_search",
            description: toolDescription(lang, "cache_search"),
            parameters: {
              query: { type: "string", description: toolParam(lang, "cache_search", "query") },
              limit: { type: "number", description: toolParam(lang, "cache_search", "limit") },
            },
            output: {
              schema: {
                type: "object",
                additionalProperties: false,
                properties: {
                  query: { type: "string" },
                  results: {
                    type: "array",
                    items: {
                      type: "object",
                      additionalProperties: false,
                      properties: {
                        url: { type: "string" },
                        title: { type: "string" },
                        excerpt: { type: "string" },
                        fetched_at: { type: "string" },
                      },
                    },
                  },
                  note: { type: "string" },
                },
              },
              render(_args, value) {
                const lines = value.results.map((r, i) =>
                  `${i + 1}. ${r.title || r.url}\n   ${r.url}\n   ${r.excerpt}`
                ).join("\n");
                return [{ type: "text", text: wrapUntrustedBlock(`Cache search: ${value.query}\n${lines || "No cached matches."}${value.note ? `\n${value.note}` : ""}`) }];
              },
            },
            async execute(args) {
              const query = String(args?.query ?? "").trim();
              if (!query) return { query, results: [], note: "query is required" };
              const limit = Math.min(Math.max(Number(args?.limit) || 8, 1), 20);
              const results = cacheSearch(query, limit).map((row) => ({
                url: row.url, title: row.title || "", excerpt: row.excerpt || "", fetched_at: row.fetched_at || "",
              }));
              return {
                query,
                results,
                ...(results.length === 0 ? { note: "No cached matches from the last 7 days. Run research first." } : {}),
              };
            },
          })));
        }
        return () => {
          for (const dispose of disposers) {
            try {
              if (typeof dispose === "function") dispose();
            } catch {}
          }
        };
      },
      logger,
    });
  });
}
