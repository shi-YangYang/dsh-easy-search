/**
 * Web fetch provider for DSH's ctx.web seam.
 *
 * Tier 1 reuses DSH's own anonymous HttpFetchProvider.
 * Tier 2 renders JS-heavy or challenge pages with a locally installed browser.
 * Tier 3 is an optional privacy-conscious Parallel MCP anonymous fallback.
 * No paid API, API key or credential is used anywhere in this chain.
 */
import { HttpFetchProvider } from "@deepseek-ai/dsh-web-fetch-http";
import {
  browserDumpDom, findSystemBrowser, isPdfTarget, looksLikePdfViewerShell,
  revealWeChatContent, slimHtml,
} from "./browser.js";
import { assertPublicUrl } from "../ssrf.js";
import { extractMainHtml } from "../html_extract.js";
import { isDomainBlocked } from "../domain_filter.js";
import { stripLoneSurrogates } from "../safe_text.js";
import { PARALLEL_MCP_URL, PARALLEL_USER_AGENT } from "../engines/shared.js";
import { parseMcpResponseText, mcpContentText } from "../mcp_adapter.js";
import { proxyFetch } from "../proxy_fetch.js";
import { createBrowserGuardProxy } from "./browser_guard.js";
import { PACKAGE_VERSION } from "../version.js";

export const FETCH_PROVIDER_ID = "easy-search";
const MIN_CONTENT_CHARS = 300;
const CHALLENGE_RE = /captcha|unusual traffic|robot check|verify you are human|enable javascript|请开启\s*javascript|安全验证|访问异常|人机验证/i;

const DEFAULT_LIMITS = Object.freeze({
  maxResponseBytes: 5_000_000,
  maxBodyChars: 200_000,
  timeoutMs: 30_000,
  maxRedirects: 5,
  userAgent: `dsh-easy-search/${PACKAGE_VERSION} (+https://github.com/shi-YangYang/dsh-easy-search)`,
});

function contentText(result) {
  return String(result?.body?.content ?? "");
}

function looksShortOrChallenged(result) {
  if (!result) return true;
  const content = contentText(result);
  if (!content.trim()) return true;
  if (result.body?.kind === "html" && CHALLENGE_RE.test(content.slice(0, 6000))) return true;
  if (result.body?.kind === "html") {
    const text = content.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return text.length < MIN_CONTENT_CHARS;
  }
  return content.trim().length < MIN_CONTENT_CHARS;
}

function postProcessFetchResult(result, url, cfg) {
  if (!result || result.body?.kind !== "html") return result;
  let html = revealWeChatContent(contentText(result), url);
  html = slimHtml(html);
  if (cfg.extract === "simple") html = extractMainHtml(html) ?? html;
  if (html === contentText(result)) return result;
  return { ...result, body: { kind: "html", content: html } };
}

async function fetchParallelKeyless(url, signal) {
  const rpc = {
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name: "web_fetch", arguments: { urls: [url], full_content: true } },
  };
  const response = await proxyFetch(PARALLEL_MCP_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "user-agent": PARALLEL_USER_AGENT,
    },
    body: JSON.stringify(rpc),
    signal: AbortSignal.any([...(signal ? [signal] : []), AbortSignal.timeout(25000)]),
  });
  if (!response.ok) {
    const error = new Error(`Parallel MCP fetch error (HTTP ${response.status})`);
    throw error;
  }
  const json = parseMcpResponseText(await response.text());
  if (!json?.result || json.error || json.result.isError) {
    throw new Error("Parallel MCP fetch returned no full content");
  }
  let data = json.result.structuredContent;
  if (!data) {
    try {
      data = JSON.parse(mcpContentText(json.result));
    } catch {
      throw new Error("Parallel MCP fetch returned invalid content");
    }
  }
  if (!Array.isArray(data?.results) || data.results.length !== 1 || data.errors?.length) {
    throw new Error("Parallel MCP fetch returned no full content");
  }
  const text = data.results[0]?.full_content;
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Parallel MCP fetch returned empty content");
  }
  return { url, statusCode: 200, body: { kind: "text", content: stripLoneSurrogates(text) }, truncated: false };
}

/**
 * Create the DSH WebFetchProvider. Dependencies are injectable for tests.
 */
export function createFetchProvider({
  getConfig = () => ({}),
  logger = console,
  httpProvider = new HttpFetchProvider(DEFAULT_LIMITS),
  browserAvailable = findSystemBrowser,
  browserFetch = browserDumpDom,
  parallelFetch = fetchParallelKeyless,
  validateUrl = assertPublicUrl,
} = {}) {
  return {
    id: FETCH_PROVIDER_ID,
    title: "Easy-Search（原生直连 + 浏览器增强）",
    description: {
      en: "Free web fetch: DSH native HTTP first, local browser rendering for JS or challenge pages, and an optional anonymous Parallel fallback. No API key or payment.",
      zh: "免费网页抓取：优先 DSH 原生 HTTP，直连受限时用本机浏览器渲染，可选 Parallel 匿名兜底。无需 API Key，不会产生费用。",
    },
    available() {
      return true;
    },
    async fetch(request, signal) {
      const url = String(request?.url ?? "");
      if (!url) throw new Error("url is required");
      const cfg = getConfig() ?? {};
      const errors = [];
      let directResult = null;
      let directFailure = null;
      try {
        directResult = await httpProvider.fetch(request, signal);
        // Preserve non-2xx native results. Browser rendering is only a
        // fallback for healthy-but-thin or challenge pages, never a way to
        // rewrite a real 4xx/5xx response into an artificial 200.
        if (Number(directResult?.statusCode ?? 0) >= 300 || !looksShortOrChallenged(directResult)) {
          return postProcessFetchResult(directResult, directResult.url || url, cfg);
        }
        errors.push(`native-http: status ${directResult.statusCode}, short or challenged content`);
      } catch (error) {
        if (signal?.aborted) throw error;
        directFailure = error;
        errors.push(`native-http: ${error?.message ?? String(error)}`);
      }

      let target = null;
      try {
        target = await validateUrl(url, { allowedCidrs: cfg.allowFakeIpCidrs ?? [] });
      } catch (error) {
        errors.push(`fallback: ${error?.message ?? String(error)}`);
      }

      // Tier 2: local headless browser, only for public URLs and non-PDF targets.
      if (cfg.browserFetch !== false && target && !isPdfTarget(url)) {
        const browserPath = browserAvailable(cfg.browserPath ?? "");
        if (browserPath) {
          let guard = null;
          try {
            guard = await createBrowserGuardProxy({ allowedCidrs: cfg.allowFakeIpCidrs ?? [] });
            const raw = await browserFetch(browserPath, url, {
              signal,
              guardProxy: guard.url,
              proxy: guard.url,
            });
            const html = typeof raw === "string" ? raw : String(raw?.html ?? "");
            const truncated = typeof raw === "object" && raw !== null && raw.truncated === true;
            if (html && html.length >= MIN_CONTENT_CHARS && !looksLikePdfViewerShell(html) && !CHALLENGE_RE.test(html.slice(0, 5000))) {
              const result = postProcessFetchResult(
                { url, statusCode: 200, body: { kind: "html", content: stripLoneSurrogates(html) }, truncated },
                url,
                cfg
              );
              return result;
            }
            errors.push(html ? "browser: short or challenge page" : "browser: no output");
          } catch (error) {
            if (signal?.aborted) throw error;
            errors.push(`browser: ${error?.message ?? String(error)}`);
          } finally {
            if (guard) await guard.close().catch(() => {});
          }
        } else {
          errors.push("browser: no installed Chrome/Edge found");
        }
      } else if (target && isPdfTarget(url)) {
        errors.push("browser: skipped for PDF target");
      }

      // Tier 3: opt-in anonymous Parallel MCP fetch. Skip URLs carrying query strings or blocked domains.
      if (cfg.parallelFetch === "keyless" && target && !target.search && !isDomainBlocked(url, cfg.blockedDomains ?? [])) {
        try {
          const result = await parallelFetch(target.href.replace(/#.*$/, ""), signal);
          if (result.body.content.trim().length >= MIN_CONTENT_CHARS) return result;
          errors.push("parallel: short content");
        } catch (error) {
          if (signal?.aborted) throw error;
          errors.push(`parallel: ${error?.message ?? String(error)}`);
        }
      }

      if (directResult) {
        logger?.warn?.(`easy-search-fetch: returning direct result for ${url} (${errors.join("; ")})`);
        return postProcessFetchResult(directResult, directResult.url || url, cfg);
      }
      if (directFailure instanceof Error) throw directFailure;
      throw new Error(`easy-search-fetch: could not fetch ${url} (${errors.join("; ")})`);
    },
  };
}
