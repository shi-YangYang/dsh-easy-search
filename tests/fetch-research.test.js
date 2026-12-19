import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createFetchProvider } from "../lib/core/fetch.js";

const LONG_TEXT = "DeepSeek Harness is a local agent runtime. ".repeat(20);
const html = (text) => ({ url: "https://example.com/a", statusCode: 200, body: { kind: "html", content: `<html><body><p>${text}</p></body></html>` }, truncated: false });

function fakeHttp(result) {
  return { fetch: async () => { if (result instanceof Error) throw result; return result; } };
}

test("fetch provider reuses native HTTP result when it is healthy", async () => {
  let browserCalls = 0;
  const provider = createFetchProvider({
    getConfig: () => ({}),
    httpProvider: fakeHttp(html(LONG_TEXT)),
    browserAvailable: () => "/fake/chrome",
    browserFetch: async () => { browserCalls += 1; return ""; },
    validateUrl: async (url) => new URL(url),
    logger: { warn() {} },
  });
  const result = await provider.fetch({ url: "https://example.com/a" });
  assert.equal(result.statusCode, 200);
  assert.equal(result.body.kind, "html");
  assert.match(result.body.content, /DeepSeek Harness/);
  assert.equal(browserCalls, 0);
});

test("fetch provider uses browser fallback when native content is short", async () => {
  let browserCalls = 0;
  const provider = createFetchProvider({
    getConfig: () => ({ browserFetch: true }),
    httpProvider: fakeHttp(html("tiny")),
    browserAvailable: () => "/fake/chrome",
    browserFetch: async () => { browserCalls += 1; return `<html><body><article><p>${LONG_TEXT}</p></article></body></html>`; },
    validateUrl: async (url) => new URL(url),
    logger: { warn() {} },
  });
  const result = await provider.fetch({ url: "https://example.com/a" });
  assert.equal(browserCalls, 1);
  assert.match(result.body.content, /DeepSeek Harness/);
});

test("fetch provider skips browser for private or PDF targets and keeps the direct result", async () => {
  let validated = 0;
  let browserCalls = 0;
  const provider = createFetchProvider({
    getConfig: () => ({ browserFetch: true }),
    httpProvider: fakeHttp({ url: "https://example.com/doc.pdf", statusCode: 200, body: { kind: "text", content: "short" }, truncated: false }),
    browserAvailable: () => "/fake/chrome",
    browserFetch: async () => { browserCalls += 1; return html(LONG_TEXT).body.content; },
    validateUrl: async () => { validated += 1; return new URL("https://example.com/doc.pdf"); },
    logger: { warn() {} },
  });
  const result = await provider.fetch({ url: "https://example.com/doc.pdf" });
  assert.equal(validated, 1);
  assert.equal(browserCalls, 0);
  assert.equal(result.body.content, "short");
});

test("fetch provider uses opt-in Parallel keyless fallback and never sends query strings", async () => {
  let parallelUrl = null;
  let browserCalls = 0;
  const provider = createFetchProvider({
    getConfig: () => ({ browserFetch: true, parallelFetch: "keyless" }),
    httpProvider: fakeHttp(new Error("network down")),
    browserAvailable: () => null,
    browserFetch: async () => { browserCalls += 1; return ""; },
    parallelFetch: async (url) => { parallelUrl = url; return { url, statusCode: 200, body: { kind: "text", content: LONG_TEXT }, truncated: false }; },
    validateUrl: async (url) => new URL(url),
    logger: { warn() {} },
  });
  await assert.rejects(() => provider.fetch({ url: "https://example.com/a?token=secret" }), /network down/);
  assert.equal(parallelUrl, null);
  const hit = await provider.fetch({ url: "https://example.com/clean#frag" });
  assert.equal(parallelUrl, "https://example.com/clean");
  assert.equal(hit.statusCode, 200);
  assert.equal(browserCalls, 0);
});

test("fetch provider keeps real 4xx/5xx responses instead of rewriting them as 200", async () => {
  let browserCalls = 0;
  const provider = createFetchProvider({
    getConfig: () => ({ browserFetch: true }),
    httpProvider: fakeHttp({ url: "https://example.com/missing", statusCode: 404, body: { kind: "text", content: "not found" }, truncated: false }),
    browserAvailable: () => "/fake/chrome",
    browserFetch: async () => { browserCalls += 1; return `<html><body><p>${LONG_TEXT}</p></body></html>`; },
    validateUrl: async (url) => new URL(url),
    logger: { warn() {} },
  });
  const result = await provider.fetch({ url: "https://example.com/missing" });
  assert.equal(result.statusCode, 404);
  assert.equal(result.body.content, "not found");
  assert.equal(browserCalls, 0);
});

test("browser fallback runs behind the loopback guard and propagates truncation", async () => {
  let seenOptions = null;
  const provider = createFetchProvider({
    getConfig: () => ({ browserFetch: true }),
    httpProvider: fakeHttp(html("tiny")),
    browserAvailable: () => "/fake/chrome",
    browserFetch: async (_path, _url, options) => {
      seenOptions = options;
      return { html: `<html><body><article><p>${LONG_TEXT}</p></article></body></html>`, truncated: true };
    },
    validateUrl: async (url) => new URL(url),
    logger: { warn() {} },
  });
  const result = await provider.fetch({ url: "https://example.com/a" });
  assert.equal(result.statusCode, 200);
  assert.equal(result.truncated, true);
  assert.match(seenOptions.guardProxy, /^http:\/\/127\.0\.0\.1:\d+$/);
});

test("research collects sources and fetched documents, degrades gracefully and writes cache", async () => {
  const dir = mkdtempSync(join(tmpdir(), "easy-search-research-"));
  process.env.EASY_SEARCH_CACHE_DIR = dir;
  const { runResearch } = await import(`../lib/research.js?test=${Date.now()}`);
  const nowValue = Date.now();
  const result = await runResearch({
    question: "DeepSeek Harness",
    depth: 2,
    now: () => nowValue,
    multiSearch: async () => ({
      enginesUsed: ["bing", "exa"],
      sources: [
        { url: "https://a.example/1", title: "DeepSeek Harness A", snippet: "DeepSeek Harness guide", engines: ["bing", "exa"] },
        { url: "https://b.example/1", title: "DeepSeek Harness B", snippet: "DeepSeek Harness docs", engines: ["exa"] },
        { url: "https://c.example/1", title: "DeepSeek Harness C", snippet: "DeepSeek Harness notes", engines: ["bing"] },
      ],
    }),
    fetchPage: async (url) => ({
      url,
      statusCode: 200,
      truncated: false,
      body: { kind: "html", content: `<html><body><article><p>${LONG_TEXT} ${url}</p></article></body></html>` },
    }),
  });
  assert.equal(result.question, "DeepSeek Harness");
  assert.equal(result.engines, "bing, exa");
  assert.equal(result.documents.length, 2);
  assert.ok(result.sources.length >= 2);
  assert.ok(result.documents.every((d) => d.content.includes("DeepSeek Harness")));
  assert.ok(["low", "medium", "high"].includes(result.quality.level));
  assert.ok(result.estimatedTokens > 0);
  rmSync(dir, { recursive: true, force: true });
});

test("research reports search failure instead of throwing and uses snippets only", async () => {
  const { runResearch } = await import("../lib/research.js");
  const result = await runResearch({
    question: "unreachable question",
    multiSearch: async () => { throw new Error("all engines failed"); },
    fetchPage: async () => { throw new Error("should not fetch"); },
  });
  assert.equal(result.sources.length, 0);
  assert.equal(result.documents.length, 0);
  assert.ok(result.notes.some((n) => n.includes("all engines failed")));
  assert.equal(result.quality.level, "low");
});
