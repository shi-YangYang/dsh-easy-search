/**
 * Shared helpers for the keyless search engines: endpoints, language and time
 * parsing, HTML fetching, snippet cleaning and result normalisation.
 */
import { getActiveBlockedDomains, isDomainBlocked } from "../domain_filter.js";
import { sanitizeSource, truncateText } from "../safe_text.js";
import { proxyFetch } from "../proxy_fetch.js";
import { PACKAGE_VERSION } from "../version.js";

export const DDG_HTML_URL = "https://html.duckduckgo.com/html/";
export const DDG_LITE_URL = "https://lite.duckduckgo.com/lite/";
export const BING_URL = "https://www.bing.com/search";
export const TAVILY_URL = "https://api.tavily.com/search";
export const FIRECRAWL_URL = "https://api.firecrawl.dev/v2/search";
export const PARALLEL_MCP_URL = "https://search.parallel.ai/mcp";
export const PARALLEL_USER_AGENT =
  `dsh-easy-search/${PACKAGE_VERSION} (+https://github.com/shi-YangYang/dsh-easy-search)`;
export const KEENABLE_MCP_URL = "https://api.keenable.ai/mcp";
export const YOUCOM_FREE_URL = "https://api.you.com/v1/agents/search";
export const ANYSEARCH_URL = "https://api.anysearch.com/v1/search";
export const EXA_MCP_URL = "https://mcp.exa.ai/mcp";
export const SEARXNG_INSTANCES = [
  "https://opnxng.com",
  "https://priv.au",
  "https://searx.be",
  "https://searx.tiekoetter.com",
  "https://search.inetol.net",
  "https://paulgo.io",
];

export const FIRECRAWL_KEYLESS_COOLDOWN_MS = 6 * 60 * 60 * 1000;
let firecrawlKeylessBlock = null;

export function proxyFingerprint() {
  const names = [
    "HTTPS_PROXY", "https_proxy", "HTTP_PROXY", "http_proxy",
    "ALL_PROXY", "all_proxy", "NO_PROXY", "no_proxy",
  ];
  return names.map((name) => String(process.env[name] ?? "")).join("|");
}

export function isFirecrawlKeylessRefusal(status, body) {
  if (status !== 403) return false;
  return /vpn|proxy|without an api key|api key from here/i.test(String(body || ""));
}

export function isFirecrawlKeylessBlocked(now = Date.now(), proxy = proxyFingerprint()) {
  if (firecrawlKeylessBlock === null) return false;
  if (firecrawlKeylessBlock.proxy !== proxy) {
    firecrawlKeylessBlock = null;
    return false;
  }
  if (now >= firecrawlKeylessBlock.until) {
    firecrawlKeylessBlock = null;
    return false;
  }
  return true;
}

export function markFirecrawlKeylessBlocked(proxy = proxyFingerprint()) {
  firecrawlKeylessBlock = { proxy, until: Date.now() + FIRECRAWL_KEYLESS_COOLDOWN_MS };
}

export const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
export const ACCEPT_LANG = "zh-CN,zh;q=0.9,en;q=0.8";

export let activeAcceptLanguage = ACCEPT_LANG;
export let activeOutputLanguage = "zh";

export function setActiveAcceptLanguage(value) {
  if (typeof value === "string" && value.trim() !== "") activeAcceptLanguage = value.trim();
}

export function setActiveOutputLanguage(value) {
  activeOutputLanguage = String(value ?? "").trim().toLowerCase() === "zh" ? "zh" : "en";
}

export function getActiveOutputLanguage() {
  return activeOutputLanguage;
}

export const LANG_PROFILES = {
  zh: { market: "zh-CN", acceptLang: "zh-CN,zh;q=0.9,en;q=0.8" },
  en: { market: "en-US", acceptLang: "en-US,en;q=0.9" },
  ru: { market: "ru-RU", acceptLang: "ru-RU,ru;q=0.9,en;q=0.8" },
  ja: { market: "ja-JP", acceptLang: "ja-JP,ja;q=0.9,en;q=0.8" },
  de: { market: "de-DE", acceptLang: "de-DE,de;q=0.9,en;q=0.8" },
  fr: { market: "fr-FR", acceptLang: "fr-FR,fr;q=0.9,en;q=0.8" },
  es: { market: "es-ES", acceptLang: "es-ES,es;q=0.9,en;q=0.8" },
  ko: { market: "ko-KR", acceptLang: "ko-KR,ko;q=0.9,en;q=0.8" },
};

export const MARKET_TO_LANG = {
  "zh-CN": "zh-CN,zh;q=0.9,en;q=0.8",
  "zh-TW": "zh-TW,zh;q=0.9,en;q=0.8",
  "en-US": "en-US,en;q=0.9",
  "en-GB": "en-GB,en;q=0.9",
  "ru-RU": "ru-RU,ru;q=0.9,en;q=0.8",
  "ja-JP": "ja-JP,ja;q=0.9,en;q=0.8",
  "de-DE": "de-DE,de;q=0.9,en;q=0.8",
  "fr-FR": "fr-FR,fr;q=0.9,en;q=0.8",
  "es-ES": "es-ES,es;q=0.9,en;q=0.8",
  "ko-KR": "ko-KR,ko;q=0.9,en;q=0.8",
};

export const TIME_RANGES = ["day", "week", "month", "year"];
export const DAYS_BY_RANGE = { day: 1, week: 7, month: 30, year: 365 };
export const SEARXNG_TIME = { day: "day", week: "week", month: "month", year: "year" };

export function searchLanguage(lang) {
  const tag = String(lang ?? "").trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(LANG_PROFILES, tag) ? tag : "en";
}

export function configLanguage(cfg) {
  const value = cfg?.lang;
  if (value === undefined || value === null) return "zh";
  const tag = String(value).trim().toLowerCase();
  return tag === "" ? "zh" : tag;
}

export function outputLanguage(lang) {
  return searchLanguage(lang) === "zh" ? "zh" : "en";
}

export function acceptLanguageFor(cfg) {
  const market = cfg?.bingMarket;
  if (market && MARKET_TO_LANG[market]) return MARKET_TO_LANG[market];
  return LANG_PROFILES[searchLanguage(configLanguage(cfg))].acceptLang;
}

export function isoDaysAgo(days) {
  return new Date(Date.now() - days * 86_400_000).toISOString().replace(/\.\d{3}Z$/, ".000Z");
}

export function parseTimeRange(input) {
  if (input === undefined || input === null) return undefined;
  if (typeof input === "object") {
    if (typeof input.after === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input.after)) {
      return { after: input.after };
    }
    if (typeof input.days === "number" && Number.isFinite(input.days) && input.days > 0) {
      return { days: input.days };
    }
    return undefined;
  }
  const s = String(input).trim().toLowerCase();
  if (s.length === 0) return undefined;
  if (TIME_RANGES.includes(s)) return { days: DAYS_BY_RANGE[s] };
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return { after: s };
  const m = s.match(/^(\d+(?:\.\d+)?)\s*(h|hour|hours|d|day|days|w|week|weeks|mo|month|months|y|year|years)$/);
  if (m) {
    const n = parseFloat(m[1]);
    const unit = m[2][0];
    const days =
      unit === "h" ? n / 24 : unit === "d" ? n : unit === "w" ? n * 7 : unit === "m" ? n * 30 : n * 365;
    return { days };
  }
  return undefined;
}

export function approximateTimeRange(days) {
  if (days <= 2) return "day";
  if (days <= 14) return "week";
  if (days <= 90) return "month";
  return "year";
}

export function decodeEntities(text) {
  return String(text)
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

const SNIPPET_NOISE =
  /\b(sign up|sign in|log in|login|subscribe( to| for)?|member[- ]?only|become a member|create (a )?free account|read more|continue reading|story continues|get started|install (the )?app|view on|medium membership|join \w+ for free|get updates from this writer|stories in your inbox|remember me for|unlock this|free to read|become a patron)\b/gi;

export function cleanSnippet(text, max = 300) {
  if (!text) return text;
  const cleaned = String(text)
    .replace(SNIPPET_NOISE, " ")
    .replace(/^\s*(#{1,6}\s*|\[\s*x?\s*\]\s*|-\s*\[\s*x?\s*\]\s*|>\s*)/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
  return truncateText(cleaned, max);
}

export function stripTags(html) {
  return decodeEntities(
    String(html)
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

export function queryOverlapTokens(query) {
  const tokens = new Set();
  for (const run of String(query).match(/[\u4e00-\u9fff]+/g) ?? []) {
    if (run.length === 2) tokens.add(run);
    for (let i = 0; i + 1 < run.length; i++) tokens.add(run.slice(i, i + 2));
  }
  for (const word of String(query).toLowerCase().split(/[^a-z0-9]+/)) {
    if (word.length >= 2) tokens.add(word);
  }
  return [...tokens];
}

/** Reject an entire batch when it shares almost no vocabulary with the query. */
export function looksRelevant(query, sources) {
  const tokens = queryOverlapTokens(query);
  if (tokens.length === 0) return true;
  const strong = tokens.filter((t) => !/^\d+$/.test(t));
  const usable = strong.length > 0 ? strong : tokens;
  const titleStrong = strong.filter((t) => /[\u4e00-\u9fff]/.test(t) || t.length >= 4);
  const titleTokens = titleStrong.length > 0 ? titleStrong : usable;
  const matched = new Set();
  const titleMatched = new Set();
  let relevant = 0;
  for (const source of sources) {
    const title = String(source.title ?? "").toLowerCase();
    const hay = `${title} ${source.snippet ?? ""} ${source.url ?? ""}`.toLowerCase();
    const hits = usable.filter((t) => hay.includes(t.toLowerCase()));
    if (hits.length > 0) {
      relevant += 1;
      for (const hit of hits) matched.add(hit);
      for (const hit of titleTokens) {
        if (title.includes(hit.toLowerCase())) titleMatched.add(hit);
      }
    }
  }
  const enoughSources = relevant >= Math.max(1, Math.ceil(sources.length / 3));
  const enoughTokens = matched.size >= Math.min(2, usable.length) || matched.size / usable.length >= 0.5;
  return enoughSources && enoughTokens && titleMatched.size > 0;
}

export function extractDdgUrl(rel) {
  if (!rel) return null;
  const m = rel.match(/uddg=([^&]+)/);
  if (m) {
    try {
      return decodeURIComponent(m[1]);
    } catch {
      return m[1];
    }
  }
  if (rel.startsWith("//")) return `https:${rel}`;
  return rel;
}

export function uniqueSources(sources, limit = 10) {
  const blocked = getActiveBlockedDomains();
  const kept = blocked.length ? sources.filter((s) => !isDomainBlocked(s.url, blocked)) : sources;
  const seen = new Set();
  const out = [];
  for (const s of kept) {
    if (s.url && !seen.has(s.url)) {
      seen.add(s.url);
      out.push(s);
    }
    if (out.length >= limit) break;
  }
  return out.map(sanitizeSource);
}

export async function fetchHtml(url, signal, acceptLang) {
  let response;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const onAbort = () => controller.abort();
    signal?.addEventListener("abort", onAbort);
    response = await proxyFetch(url, {
      headers: { "user-agent": USER_AGENT, "accept-language": acceptLang ?? activeAcceptLanguage },
      signal: controller.signal,
      redirect: "follow",
    });
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error(`connection error: ${error?.message ?? String(error)}`);
  }
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url.split("?")[0]}`);
  }
  const html = await response.text();
  if (response.status === 202 || /anomaly|captcha|unusual traffic|robot check/i.test(html.slice(0, 4000))) {
    throw new Error("search provider is rate-limited right now (anti-bot challenge)");
  }
  return html;
}

export async function fetchHtmlWithRetry(url, signal, acceptLang) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const html = await fetchHtml(url, signal, acceptLang);
      if (html.length > 500) return html;
      lastError = new Error(`empty response (${html.length} bytes)`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  throw lastError ?? new Error("fetch failed");
}
