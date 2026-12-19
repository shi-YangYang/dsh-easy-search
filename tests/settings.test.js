import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SETTINGS, VOLATILE_KEYS, validateSettingsPatch, patchToOps, resetOps, orderFallback,
} from "../lib/core/settings.js";
import { ALL_ENGINE_IDS } from "../lib/engines/catalog.js";

test("defaults cover every free engine in fallback order and exclude toolbox from volatile writes", () => {
  assert.equal(DEFAULT_SETTINGS.fallbackOrder.length, ALL_ENGINE_IDS.length);
  assert.equal(VOLATILE_KEYS.includes("toolbox"), false);
  assert.equal(patchToOps({ toolbox: true, provider: "exa" }).some((op) => op.path[0] === "toolbox"), false);
  assert.equal(patchToOps({ toolbox: true, provider: "exa" }).length, 1);
});

test("validateSettingsPatch accepts a full valid patch", () => {
  const input = {
    provider: "multi",
    enabledEngines: ["bing", "exa"],
    fallbackOrder: ["exa", "bing"],
    disabledTools: ["video_search"],
    toolbox: true,
    lang: "en",
    safeSearch: "strict",
    bingMarket: "en-US",
    cache: true,
    cacheTtl: 10,
    multiMaxEngines: 3,
    multiMinSources: 2,
    multiMaxResults: 30,
    searchBudgetMs: 15000,
    browserFetch: false,
    parallelFetch: "keyless",
    blockedDomains: ["https://example.com/path", "example.com"],
    searxngInstances: ["https://searx.example/"],
    searchProxy: "socks5://127.0.0.1:1080",
  };
  const { patch, errors } = validateSettingsPatch(input);
  assert.deepEqual(errors, []);
  assert.equal(patch.provider, "multi");
  assert.deepEqual(patch.enabledEngines, ["bing", "exa"]);
  assert.equal(patch.fallbackOrder.length, ALL_ENGINE_IDS.length);
  assert.equal(patch.fallbackOrder[0], "exa");
  assert.deepEqual(patch.blockedDomains, ["example.com"]);
  assert.deepEqual(patch.searxngInstances, ["https://searx.example"]);
});

test("validateSettingsPatch rejects unknown keys, engines, tools and bad ranges", () => {
  const { errors } = validateSettingsPatch({
    nope: 1,
    provider: "not-a-real-engine",
    enabledEngines: ["bing", "not-an-engine"],
    disabledTools: ["rm_rf"],
    cacheTtl: 99,
    multiMaxEngines: 0,
    multiMinSources: 11,
    multiMaxResults: 0,
    searchBudgetMs: 500,
    parallelFetch: "keyed",
    searxngInstances: ["javascript:alert(1)"],
    searchProxy: "not a proxy",
    blockedDomains: "x",
    toolbox: "yes",
  });
  for (const expected of [
    "unknown setting: nope", "provider must be", "unknown engine", "unknown tool",
    "cacheTtl", "multiMaxEngines", "multiMinSources", "multiMaxResults", "searchBudgetMs",
    "parallelFetch", "searxngInstances", "searchProxy", "blockedDomains", "toolbox",
  ]) {
    assert.ok(errors.some((e) => e.includes(expected)), `missing error ${expected}`);
  }
});

test("patchToOps emits only volatile keys and resetOps preserves manual integration", () => {
  const ops = patchToOps({ provider: "bing", toolbox: false, enabledEngines: [] });
  assert.deepEqual(ops.map((op) => op.path[0]), ["provider", "enabledEngines"]);
  const reset = resetOps();
  assert.equal(reset.length, VOLATILE_KEYS.length - 1);
  assert.equal(reset.some((op) => op.path[0] === "webIntegration" || op.path[0] === "toolbox"), false);
  assert.ok(reset.find((op) => op.path[0] === "provider" && op.value === "auto"));
});

test("orderFallback swaps neighbours and clamps at ends", () => {
  const order = ["bing", "exa", "ddg"];
  assert.equal(orderFallback("exa", "up", order)[0], "exa");
  assert.equal(orderFallback("bing", "up", order)[0], "bing");
  assert.equal(orderFallback("exa", "down", order)[1], "ddg");
});
