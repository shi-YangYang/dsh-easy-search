// SearXNG meta-search over public or user-configured instances (free, no credential).
import {
  uniqueSources, approximateTimeRange, SEARXNG_INSTANCES, SEARXNG_TIME,
  USER_AGENT, looksRelevant,
} from "./shared.js";
import { proxyFetch } from "../proxy_fetch.js";

export async function searchSearxng(query, maxResults, options, signal) {
  const instances = options?.searxngInstances?.length ? options.searxngInstances : SEARXNG_INSTANCES;
  const errors = [];
  for (const base of instances) {
    try {
      const params = new URLSearchParams({ q: query, format: "json" });
      if (options?.timeRange) {
        const tr = SEARXNG_TIME[approximateTimeRange(options.timeRange.days ?? 7)];
        if (tr) params.set("time_range", tr);
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const onAbort = () => ctrl.abort();
      signal?.addEventListener("abort", onAbort);
      const response = await proxyFetch(`${base}/search?${params}`, {
        headers: { "user-agent": USER_AGENT, accept: "application/json" },
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      if (!response.ok) {
        errors.push(`${base}: HTTP ${response.status}`);
        continue;
      }
      const data = await response.json().catch(() => null);
      if (!data || !Array.isArray(data.results)) {
        errors.push(`${base}: invalid JSON`);
        continue;
      }
      const sources = data.results
        .filter((r) => r.url)
        .map((r) => ({
          url: r.url,
          ...(r.title ? { title: String(r.title) } : {}),
          ...(r.content ? { snippet: String(r.content) } : {}),
        }));
      if (sources.length > 0) {
        const unique = uniqueSources(sources, maxResults ?? 10);
        if (!looksRelevant(query, unique)) {
          errors.push(`${base}: irrelevant results`);
          continue;
        }
        return { sources: unique, truncated: false };
      }
      errors.push(`${base}: 0 results`);
    } catch (error) {
      errors.push(`${base}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  const detail = errors.length > 0 ? errors.join(", ") : "no instances configured";
  throw new Error(`all SearXNG instances failed: ${detail.slice(0, 300)}`);
}
