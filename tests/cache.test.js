import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "easy-search-cache-"));
process.env.EASY_SEARCH_CACHE_DIR = dir;
const cache = await import("../lib/cache.js");

test.after(() => rmSync(dir, { recursive: true, force: true }));

test("page cache respects configured TTL, counts fresh rows and clears all rows", () => {
  const t0 = 1_000_000;
  const ttl = 5 * 60_000;
  cache.put("https://example.com/old", "Old", "DeepSeek Harness old page", t0);
  cache.put("https://example.com/new", "New", "DeepSeek Harness new page", t0 + 4 * 60_000);
  assert.equal(cache.countFresh(ttl, t0 + 4 * 60_000 + 1), 2);
  assert.equal(cache.getFresh("https://example.com/old", ttl, t0 + 4 * 60_000 + 1)?.title, "Old");
  assert.equal(cache.getFresh("https://example.com/old", ttl, t0 + ttl + 1), null);
  assert.equal(cache.search("DeepSeek", 8, { maxAgeMs: ttl, now: t0 + ttl + 1 }).length, 1);
  assert.equal(cache.countFresh(ttl, t0 + ttl + 1), 1);
  assert.equal(cache.countFresh(0, t0 + ttl + 1), 0);
  assert.equal(cache.countFresh(ttl, t0 + 5 * 60_000 + ttl + 1), 0);
  assert.equal(cache.clearAll(), true);
  assert.equal(cache.countFresh(60 * 60_000, t0 + 5 * 60_000), 0);
});

test("cache window follows cache switch and clamps TTL minutes", () => {
  assert.deepEqual(cache.resolveCacheWindow({ cache: true, cacheTtl: 15 }), { enabled: true, ttlMs: 900_000, minutes: 15 });
  assert.equal(cache.resolveCacheWindow({ cache: false, cacheTtl: 15 }).enabled, false);
  assert.equal(cache.resolveCacheWindow({ cache: true, cacheTtl: 0 }).enabled, false);
  assert.equal(cache.resolveCacheWindow({ cache: true, cacheTtl: 999 }).ttlMs, 60 * 60_000);
  assert.equal(cache.resolveCacheWindow({}).ttlMs, 5 * 60_000);
});
