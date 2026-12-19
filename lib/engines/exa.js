// Exa keyless MCP endpoint (free, anonymous public quota).
import { EXA_MCP_URL } from "./shared.js";
import { proxyFetch } from "../proxy_fetch.js";

const DAY_MS = 86_400_000;

function withinTimeWindow(publishedAt, timeRange) {
  if (!timeRange) return true;
  const date = Date.parse(String(publishedAt ?? ""));
  if (!Number.isFinite(date)) return true;
  if (typeof timeRange.after === "string" && timeRange.after !== "") {
    const start = Date.parse(timeRange.after);
    return !Number.isFinite(start) || date >= start;
  }
  const days = Number(timeRange.days);
  if (Number.isFinite(days) && days > 0) return date >= Date.now() - days * DAY_MS - DAY_MS;
  return true;
}

export async function searchExa(query, maxResults, timeRange, signal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);
  let response;
  try {
    response = await proxyFetch(EXA_MCP_URL, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: { name: "web_search_exa", arguments: { query, numResults: maxResults ?? 5 } },
      }),
      signal: controller.signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error(`Exa MCP request failed: ${error?.message ?? String(error)}`);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
  if (!response.ok) throw new Error(`Exa MCP error (HTTP ${response.status})`);
  const text = await response.text();
  let json = null;
  for (const line of text.split("\n")) {
    if (line.startsWith("data: ")) {
      try {
        json = JSON.parse(line.slice(6));
        break;
      } catch {}
    }
  }
  if (!json || json.error) {
    throw new Error(`Exa MCP error: ${json?.error?.message ?? "no data"}`);
  }
  const textBlocks = (json.result?.content ?? [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");
  const sources = [];
  for (const block of textBlocks.split(/\n(?=Title:)/)) {
    const title = block.match(/^Title: (.+)$/m)?.[1];
    const url = block.match(/^URL: (\S+)$/m)?.[1];
    const published = block.match(/^Published: (.+)$/m)?.[1];
    const highlights = block
      .split(/^Highlights:$/m)[1]
      ?.split("\n")
      .filter((l) => l.trim() && !l.trim().startsWith("..."))
      .slice(0, 3)
      .join(" ");
    if (!url) continue;
    sources.push({
      url,
      ...(title ? { title } : {}),
      ...(highlights ? { snippet: highlights.slice(0, 300) } : {}),
      ...(published && /^\d{4}-\d{2}-\d{2}/.test(published) ? { publishedAt: published } : {}),
    });
  }
  const kept = timeRange ? sources.filter((source) => withinTimeWindow(source.publishedAt, timeRange)) : sources;
  return { sources: kept, truncated: false };
}
