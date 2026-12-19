// You.com free tier (100 searches/day, no registration or API key).
import { YOUCOM_FREE_URL, uniqueSources } from "./shared.js";
import { proxyFetch } from "../proxy_fetch.js";

export async function searchYoucom(query, maxResults, signal) {
  const params = new URLSearchParams({ query, count: String(Math.min(maxResults ?? 10, 20)) });
  const response = await proxyFetch(`${YOUCOM_FREE_URL}?${params}`, {
    method: "GET",
    redirect: "error",
    headers: { accept: "application/json" },
    signal: AbortSignal.any([...(signal !== undefined ? [signal] : []), AbortSignal.timeout(15000)]),
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`You.com API error (HTTP ${response.status}): ${detail.slice(0, 200)}`);
  }
  const data = await response.json();
  const sources = (data.results?.web ?? [])
    .filter((r) => r.url)
    .map((r) => {
      const snippet = Array.isArray(r.snippets)
        ? r.snippets.filter((s) => typeof s === "string" && s).join(" ")
        : (r.description ?? "");
      return {
        url: r.url,
        ...(r.title ? { title: String(r.title) } : {}),
        ...(snippet ? { snippet: String(snippet).slice(0, 300) } : {}),
      };
    });
  return { sources: uniqueSources(sources, maxResults ?? 10), truncated: false };
}
