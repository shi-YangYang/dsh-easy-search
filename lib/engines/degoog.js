// Degoog self-hosted aggregator engine (free, user-provided instances, no credential).
import {
  uniqueSources, approximateTimeRange, USER_AGENT, looksRelevant,
} from "./shared.js";
import { proxyFetch } from "../proxy_fetch.js";

const DEGOOG_TIME = { day: "day", week: "week", month: "month", year: "year" };

export function degoogSearchUrl(base, query, { timeRange, lang } = {}) {
  const root = String(base ?? "").trim().replace(/\/+$/, "");
  const endpoint = /\/api$/i.test(root) ? `${root}/search` : `${root}/api/search`;
  const params = new URLSearchParams({ q: String(query ?? ""), type: "web" });
  if (timeRange) {
    const tr = DEGOOG_TIME[approximateTimeRange(timeRange.days ?? 7)];
    if (tr) params.set("time", tr);
  }
  if (lang) params.set("lang", String(lang));
  return `${endpoint}?${params}`;
}

export async function searchDegoog(query, maxResults, options, signal) {
  const instances = (Array.isArray(options?.degoogInstances) ? options.degoogInstances : [])
    .map((entry) => String(entry ?? "").trim())
    .filter(Boolean);
  const errors = [];
  for (const base of instances) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      const onAbort = () => ctrl.abort();
      signal?.addEventListener("abort", onAbort);
      const response = await proxyFetch(
        degoogSearchUrl(base, query, { timeRange: options?.timeRange, lang: options?.lang }),
        {
          headers: { "user-agent": USER_AGENT, accept: "application/json" },
          redirect: "error",
          signal: ctrl.signal,
        }
      );
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      if (!response.ok) {
        errors.push(`${base}: HTTP ${response.status}`);
        continue;
      }
      const data = await response.json().catch(() => null);
      const rows = Array.isArray(data?.results) ? data.results : [];
      const sources = rows
        .filter((row) => row && row.url)
        .map((row) => ({
          url: String(row.url),
          ...(row.title ? { title: String(row.title) } : {}),
          ...(row.snippet ?? row.content ? { snippet: String(row.snippet ?? row.content) } : {}),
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
  const detail = errors.length > 0 ? errors.join(", ") : "no degoog instances configured";
  throw new Error(`all degoog instances failed: ${detail.slice(0, 300)}`);
}
