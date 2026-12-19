import test from "node:test";
import assert from "node:assert/strict";
import { registerResearchTools } from "../lib/research.js";

test("research and cache_search unregister independently when disabled", async () => {
  const active = new Map();
  const listeners = [];
  const sctx = {
    effect(fn) { const dispose = fn(); return () => { if (typeof dispose === "function") dispose(); }; },
    on(event, callback) { if (event === "settings/document-updated") listeners.push(callback); return () => {}; },
    tools: {
      register(definition) {
        active.set(definition.name, definition);
        return () => active.delete(definition.name);
      },
    },
  };
  const ctx = { inject(_deps, callback) { callback(sctx); } };
  const disabled = new Set();
  let config = { cache: true, cacheTtl: 5 };
  registerResearchTools(ctx, {
    getConfig: () => config,
    ns: "easy-search",
    isToolDisabled: (id) => disabled.has(id),
    multiSearch: async () => ({ sources: [], enginesUsed: [] }),
    registerTool: (target, definition) => target.tools.register(definition),
    logger: { warn() {} },
  });
  assert.deepEqual([...active.keys()].sort(), ["cache_search", "research"]);
  disabled.add("research");
  for (const cb of listeners) cb("easy-search");
  assert.deepEqual([...active.keys()], ["cache_search"]);
  disabled.add("cache_search");
  for (const cb of listeners) cb("easy-search");
  assert.deepEqual([...active.keys()], []);
  disabled.clear();
  for (const cb of listeners) cb("easy-search");
  assert.deepEqual([...active.keys()].sort(), ["cache_search", "research"]);

  config = { cache: false, cacheTtl: 5 };
  const disabledResult = await active.get("cache_search").execute({ query: "DeepSeek" });
  assert.equal(disabledResult.results.length, 0);
  assert.match(disabledResult.note, /disabled in Preferences/);
});
