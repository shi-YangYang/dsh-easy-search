import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  ALL_ENGINE_IDS, DEFAULT_ENABLED_ENGINES, ENGINE_BY_ID, SEARCH_MODES, TIME_ENGINES,
} from "../lib/engines/catalog.js";
import {
  routeEngines, chainForPreference, normalizeFallbackOrder, normalizeEnabledEngines,
  domainOf, rankMergedResults, enabledEnginesInOrder,
} from "../lib/core/routing.js";
import { createSearchService } from "../lib/core/search.js";
import { parseTimeRange } from "../lib/engines/shared.js";

const FREE_ENGINES = [
  "bing", "ddg", "ddg-lite", "anysearch", "searxng", "degoog", "exa", "tavily",
  "keenable", "firecrawl", "parallel", "you", "agy",
  "baidu-html", "so360", "sogou", "wechat", "toutiao",
];

test("catalog contains exactly the 18 free engines and no paid engines", () => {
  assert.deepEqual([...ALL_ENGINE_IDS].sort(), [...FREE_ENGINES].sort());
  assert.equal(Object.keys(ENGINE_BY_ID).length, FREE_ENGINES.length);
  assert.ok(ALL_ENGINE_IDS.every((id) => FREE_ENGINES.includes(id)));
  assert.equal(SEARCH_MODES.length, 20);
  assert.ok(DEFAULT_ENABLED_ENGINES.every((id) => ALL_ENGINE_IDS.includes(id)));
});

test("routing prefers language pool, intent head and time-capable engines", () => {
  const cfg = { enabledEngines: [...DEFAULT_ENABLED_ENGINES, "baidu-html"], fallbackOrder: [...ALL_ENGINE_IDS] };
  const zh = routeEngines("DeepSeek Harness 最新更新", cfg);
  assert.equal(zh[0], "bing");
  assert.ok(zh.indexOf("anysearch") < zh.indexOf("baidu-html"));
  const en = routeEngines("DeepSeek Harness release notes", cfg);
  assert.equal(en[0], "bing");
  const timed = routeEngines("DeepSeek Harness release notes", cfg, { timeRange: true });
  assert.ok(TIME_ENGINES.includes(timed[0]));
  assert.ok(timed.indexOf("exa") < timed.indexOf("bing"));
});

test("fallback order normalization keeps every engine once", () => {
  const reversed = normalizeFallbackOrder([...ALL_ENGINE_IDS].reverse());
  assert.equal(reversed.length, ALL_ENGINE_IDS.length);
  assert.equal(new Set(reversed).size, ALL_ENGINE_IDS.length);
  assert.equal(reversed[0], "toutiao");
  const withJunk = normalizeFallbackOrder(["bing", "bing", "not-real"]);
  assert.equal(withJunk[0], "bing");
  assert.equal(withJunk.length, ALL_ENGINE_IDS.length);
});

test("disabled engines are excluded and empty enabled list stays empty", () => {
  assert.deepEqual(normalizeEnabledEngines([]), []);
  assert.equal(enabledEnginesInOrder({ enabledEngines: ["bing", "exa"] }).length, 2);
});

test("explicit engine chain promotes time support and reports skip reasons", () => {
  const cfg = { enabledEngines: ["bing", "exa", "ddg"] };
  assert.deepEqual(chainForPreference("exa", "q", cfg).chain, ["exa", "bing", "ddg"]);
  const timed = chainForPreference("bing", "q", cfg, { timeRange: true });
  assert.equal(timed.chain[0], "exa");
  assert.equal(timed.reason, "time-filter");
  const disabled = chainForPreference("bing", "q", { enabledEngines: ["exa"] });
  assert.equal(disabled.reason, "disabled");
  assert.deepEqual(disabled.chain, ["exa"]);
});

test("time range parsing accepts fixed, relative and absolute inputs", () => {
  assert.deepEqual(parseTimeRange("week"), { days: 7 });
  assert.deepEqual(parseTimeRange("12h"), { days: 0.5 });
  assert.deepEqual(parseTimeRange("2026-07-01"), { after: "2026-07-01" });
  assert.equal(parseTimeRange("nonsense"), undefined);
});

test("domain diversity interleaving and registered-domain approximation", () => {
  assert.equal(domainOf("https://blog.example.co.uk/a"), "example.co.uk");
  assert.equal(domainOf("https://www.example.com/a"), "example.com");
  const items = [
    { domain: "a.com", order: 0 }, { domain: "a.com", order: 1 },
    { domain: "b.com", order: 2 }, { domain: "c.com", order: 3 },
  ];
  assert.deepEqual(rankMergedResults(items).map((x) => x.domain), ["a.com", "b.com", "c.com", "a.com"]);
});

function makeService(overrides = {}, extra = {}) {
  const config = {
    provider: "auto",
    enabledEngines: ["bing", "exa", "ddg"],
    fallbackOrder: ["bing", "exa", "ddg"],
    lang: "zh",
    safeSearch: "off",
    cache: true,
    cacheTtl: 5,
    multiMaxEngines: 3,
    multiMinSources: 1,
    searchBudgetMs: 5000,
    ...extra,
  };
  return { config, service: createSearchService({ getConfig: () => config, overrideRunners: overrides, logger: { warn() {} } }) };
}

test("search falls back after an engine error, filters blocked domains and caches", async () => {
  let calls = 0;
  const { service } = makeService({
    bing: async () => {
      calls += 1;
      return { sources: [{ url: "https://blocked.example/a", title: "blocked" }], truncated: false };
    },
    exa: async () => ({
      sources: [
        { url: "https://good.example.com/1", title: "DeepSeek Harness", snippet: "DeepSeek Harness guide" },
        { url: "https://good.example.com/2", title: "DeepSeek Harness docs", snippet: "More DeepSeek Harness details" },
      ],
      truncated: false,
    }),
  }, { blockedDomains: ["blocked.example"] });
  const first = await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(first.provider, "exa");
  assert.equal(first._cache, "miss");
  assert.equal(first.sources.length, 2);
  const second = await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(second._cache, "hit");
  assert.equal(calls, 1);
});

test("all engines failing produces a clear error; cooldown skips failing engine next time", async () => {
  const dir = mkdtempSync(join(tmpdir(), "easy-search-test-"));
  try {
    let bingCalls = 0;
    const config = {
      provider: "auto", enabledEngines: ["bing", "exa"], fallbackOrder: ["bing", "exa"],
      lang: "zh", cache: false, multiMaxEngines: 2, multiMinSources: 1, searchBudgetMs: 5000,
    };
    const service = createSearchService({
      getConfig: () => config,
      cooldownPath: join(dir, "cooldowns.json"),
      logger: { warn() {} },
      overrideRunners: {
        bing: async () => { bingCalls += 1; throw new Error("unusual traffic captcha"); },
        exa: async () => ({ sources: [{ url: "https://ok.example/1", title: "DeepSeek Harness", snippet: "DeepSeek Harness" }], truncated: false }),
      },
    });
    const first = await service.searchOnce({ query: "DeepSeek Harness", engine: "bing" });
    assert.equal(first.provider, "exa");
    assert.equal(bingCalls, 1);
    assert.equal(service.isCooling("bing"), true);
    const second = await service.searchOnce({ query: "DeepSeek Harness", engine: "bing" });
    assert.equal(second.provider, "exa");
    assert.equal(bingCalls, 1);
    assert.equal(service.diagnostics().find((e) => e.id === "bing").cooling, true);
    service.clearCooldown("bing");
    assert.equal(service.isCooling("bing"), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("search result cache honors a reduced TTL and is cleared while disabled", async () => {
  let clock = 1_000_000;
  let calls = 0;
  const config = {
    provider: "exa", enabledEngines: ["exa"], fallbackOrder: ["exa"], lang: "en",
    cache: true, cacheTtl: 60, multiMinSources: 1, multiMaxEngines: 1, searchBudgetMs: 5000,
  };
  const service = createSearchService({
    getConfig: () => config,
    now: () => clock,
    logger: { warn() {} },
    overrideRunners: {
      exa: async () => {
        calls += 1;
        return {
          sources: [
            { url: `https://good.example/${calls}/1`, title: "DeepSeek Harness", snippet: "DeepSeek Harness guide" },
            { url: `https://good.example/${calls}/2`, title: "DeepSeek Harness docs", snippet: "More DeepSeek Harness details" },
          ],
          truncated: false,
        };
      },
    },
  });
  const hit = await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(hit._cache, "miss");
  clock += 10 * 60_000;
  assert.equal((await service.searchOnce({ query: "DeepSeek Harness" }))._cache, "hit");
  assert.equal(calls, 1);
  config.cacheTtl = 5;
  const expired = await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(expired._cache, "miss");
  assert.equal(calls, 2);
  config.cache = false;
  await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(calls, 3);
  config.cache = true;
  config.cacheTtl = 60;
  const afterReenable = await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(afterReenable._cache, "miss");
  assert.equal(calls, 4);
  assert.equal(service.cacheSize(), 1);
});

test("disabling cache with no search in between still drops old hits on re-enable", async () => {
  let clock = 1_000_000;
  let calls = 0;
  const config = {
    provider: "exa", enabledEngines: ["exa"], fallbackOrder: ["exa"], lang: "en",
    cache: true, cacheTtl: 60, multiMinSources: 1, multiMaxEngines: 1, searchBudgetMs: 5000,
  };
  const service = createSearchService({
    getConfig: () => config,
    now: () => clock,
    logger: { warn() {} },
    overrideRunners: {
      exa: async () => {
        calls += 1;
        return {
          sources: [
            { url: `https://good.example/${calls}/1`, title: "DeepSeek Harness", snippet: "DeepSeek Harness guide" },
            { url: `https://good.example/${calls}/2`, title: "DeepSeek Harness docs", snippet: "More DeepSeek Harness details" },
          ],
          truncated: false,
        };
      },
    },
  });
  assert.equal((await service.searchOnce({ query: "DeepSeek Harness" }))._cache, "miss");
  clock += 10 * 60_000;
  // Settings lifecycle calls syncCachePolicy on both transitions; no search
  // runs while caching is disabled.
  config.cache = false;
  assert.equal(service.syncCachePolicy(config), false);
  config.cache = true;
  assert.equal(service.syncCachePolicy(config), true);
  const afterReenable = await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(afterReenable._cache, "miss");
  assert.equal(calls, 2);
  // cacheTtl: 0 has the same disabled semantics.
  config.cacheTtl = 0;
  assert.equal(service.syncCachePolicy(config), false);
  config.cacheTtl = 60;
  assert.equal(service.syncCachePolicy(config), true);
  const afterZeroTtl = await service.searchOnce({ query: "DeepSeek Harness" });
  assert.equal(afterZeroTtl._cache, "miss");
  assert.equal(calls, 3);
});

test("explicit mode returns engine error when only engine fails", async () => {
  const { service } = makeService({
    bing: async () => { throw new Error("captcha"); },
    exa: async () => ({ sources: [], truncated: false }),
  }, { enabledEngines: ["bing"], fallbackOrder: ["bing"] });
  await assert.rejects(() => service.searchOnce({ query: "DeepSeek Harness" }), /captcha|anti-bot|rate-limited/);
});

test("multi search merges duplicate URLs, records engines and interleaves domains", async () => {
  const { service } = makeService({
    bing: async () => ({
      sources: [
        { url: "https://a.example/1", title: "A1", snippet: "DeepSeek Harness alpha" },
        { url: "https://a.example/2", title: "A2", snippet: "DeepSeek Harness alpha two" },
      ],
      truncated: false,
    }),
    exa: async () => ({
      sources: [
        { url: "https://a.example/1", title: "A1", snippet: "DeepSeek Harness alpha updated" },
        { url: "https://b.example/1", title: "B1", snippet: "DeepSeek Harness beta" },
      ],
      truncated: false,
    }),
    ddg: async () => ({ sources: [{ url: "https://c.example/1", title: "C1", snippet: "DeepSeek Harness gamma" }], truncated: false }),
  });
  const result = await service.multiSearch({ query: "DeepSeek Harness", maxResults: 8 });
  const shared = result.sources.find((s) => s.url === "https://a.example/1");
  assert.deepEqual(shared.engines.sort(), ["bing", "exa"]);
  assert.equal(new Set(result.sources.map((s) => s.url)).size, 4);
  assert.equal(result.sources[0].url, "https://a.example/1");
  assert.equal(result.sources[1].url, "https://b.example/1");
  assert.equal(result.sources[2].url, "https://c.example/1");
  assert.deepEqual(result.enginesUsed.sort(), ["bing", "ddg", "exa"]);
});

test("multi mode works through searchOnce and returns strict provider result", async () => {
  const { service, config } = makeService({
    bing: async () => ({ sources: [{ url: "https://a.example/1", title: "DeepSeek Harness", snippet: "DeepSeek Harness" }], truncated: false }),
    exa: async () => ({ sources: [{ url: "https://b.example/1", title: "DeepSeek Harness docs", snippet: "DeepSeek Harness docs" }], truncated: false }),
    ddg: async () => ({ sources: [{ url: "https://c.example/1", title: "DeepSeek Harness guide", snippet: "DeepSeek Harness guide" }], truncated: false }),
  }, { provider: "multi" });
  const result = await service.search({ query: "DeepSeek Harness", maxResults: 3 });
  assert.deepEqual(Object.keys(result).sort(), ["sources", "truncated"]);
  assert.equal(result.sources.length, 3);
  assert.equal(config.provider, "multi");
});

test("multi search throws after every engine fails", async () => {
  const { service } = makeService({
    bing: async () => { throw new Error("boom"); },
    exa: async () => { throw new Error("boom2"); },
    ddg: async () => { throw new Error("boom3"); },
  });
  await assert.rejects(() => service.multiSearch({ query: "DeepSeek Harness" }), /all multi-search engines failed/);
});

test("multi search honors configured default result limit and an unlimited engine cap", async () => {
  const seen = [];
  const runner = (name) => async () => {
    seen.push(name);
    return { sources: [{ url: `https://${name}.example/1`, title: name, snippet: name }], truncated: false };
  };
  const { service } = makeService(
    { bing: runner("bing"), exa: runner("exa"), ddg: runner("ddg") },
    { multiMaxEngines: 0, multiMaxResults: 2 },
  );
  const result = await service.multiSearch({ query: "DeepSeek Harness" });
  assert.equal(seen.length, 3);
  assert.equal(result.sources.length, 2);
  assert.equal(result.enginesUsed.length, 3);
});

test("engine test reports ok/failure and honors time range", async () => {
  let seen = null;
  const { service } = makeService({
    exa: async (args) => { seen = args.timeRange; return { sources: [{ url: "https://a.example/1", title: "DeepSeek Harness", snippet: "x" }], truncated: false }; },
    bing: async () => { throw new Error("captcha"); },
  });
  const ok = await service.testEngine("exa", "DeepSeek Harness", "3d");
  assert.equal(ok.ok, true);
  assert.deepEqual(seen, { days: 3 });
  const bad = await service.testEngine("bing", "DeepSeek Harness");
  assert.equal(bad.ok, false);
  assert.match(bad.error, /captcha/);
});
