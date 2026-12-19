// Parallel anonymous MCP search (free public quota, no API key).
import {
  PARALLEL_MCP_URL, PARALLEL_USER_AGENT, uniqueSources, isoDaysAgo,
} from "./shared.js";
import { parseMcpResponseText } from "../mcp_adapter.js";
import { proxyFetch } from "../proxy_fetch.js";

const PARALLEL_MCP_SESSION = (() => {
  let id = "";
  for (let i = 0; i < 32; i++) id += Math.floor(Math.random() * 16).toString(16);
  return id;
})();

export async function searchParallel(query, maxResults, timeRange, signal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);
  if (signal?.aborted) controller.abort();
  let text;
  try {
    const after = timeRange
      ? timeRange.after ?? (timeRange.days !== undefined ? isoDaysAgo(timeRange.days).slice(0, 10) : undefined)
      : undefined;
    const objective = after ? `${query} (prefer results published after ${after})` : query;
    const response = await proxyFetch(PARALLEL_MCP_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        "user-agent": PARALLEL_USER_AGENT,
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: {
          name: "web_search",
          arguments: { objective, search_queries: [query], session_id: PARALLEL_MCP_SESSION },
        },
      }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Parallel MCP error (HTTP ${response.status})`);
    text = await response.text();
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error(`Parallel MCP request failed: ${error?.message ?? String(error)}`);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
  const json = parseMcpResponseText(text);
  if (!json) throw new Error("Parallel MCP parse failed: invalid JSON or SSE");
  if (json.error) throw new Error(`Parallel MCP error: ${json.error.message ?? "unknown error"}`);
  if (!Array.isArray(json.result?.content)) throw new Error("Parallel MCP malformed content");
  const blocks = json.result.content.filter((b) => b?.type === "text" && typeof b.text === "string").map((b) => b.text);
  if (json.result?.isError) throw new Error(`Parallel MCP error: ${blocks.join(" ").slice(0, 200) || "tool call failed"}`);
  let payload = null;
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block);
      if (Array.isArray(parsed?.results)) {
        payload = parsed;
        break;
      }
    } catch {}
  }
  if (!payload) throw new Error("Parallel MCP malformed search results");
  const sources = payload.results
    .filter((r) => r.url)
    .map((r) => {
      const excerpt = (r.excerpts ?? []).find((e) => String(e).trim().length > 0);
      return {
        url: r.url,
        ...(r.title ? { title: String(r.title) } : {}),
        ...(excerpt ? { snippet: String(excerpt).slice(0, 300) } : {}),
        ...(r.publish_date ? { publishedAt: String(r.publish_date) } : {}),
      };
    });
  return { sources: uniqueSources(sources, maxResults ?? 10), truncated: false };
}
