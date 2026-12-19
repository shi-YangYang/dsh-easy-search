// Lightweight HTTP helper for the free vertical and scholar engines.
// Uses node:http(s) directly so headers and response bytes stay under our
// control; proxy settings follow proxy.js / environment conventions.
import http from "node:http";
import https from "node:https";
import { agentForUrl } from "./proxy.js";

export function htmlToText(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
}

// ---------- remote JSON helpers (node:https; header case preserved) ----------

export function httpsJson(method, url, { headers = {}, body, timeoutMs = 30000, signal } = {}) {
  return jsonRequest(method, url, { headers, body, timeoutMs, signal });
}

/** Format a Retry-After header for an error message: seconds get an `s`, dates pass through. */
export function retryAfterHint(value) {
  const text = String(value ?? "").trim();
  if (text === "") return "";
  return ` retry-after: ${/^\d+$/.test(text) ? `${text}s` : text}`;
}

// Local endpoints may use plain http://, so choose transport by target
// protocol; proxy.js decides when a proxy applies.
export function jsonRequest(method, url, { headers = {}, body, timeoutMs = 30000, signal, maxBytes = Infinity } = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    // 云端服务同样可能只能经代理到达（企业出网/受限网络）：沿用环境里的代理配置。
    const agent = agentForUrl(url);
    const transport = u.protocol === "http:" ? http : https;
    const port = u.port || (u.protocol === "http:" ? 80 : 443);
    const req = transport.request(
      { hostname: u.hostname, port, path: u.pathname + u.search, method, headers, timeout: timeoutMs, ...(agent ? { agent } : {}) },
      (res) => {
        const chunks = [];
        let bytes = 0;
        res.on("error", reject);
        res.on("data", (c) => {
          bytes += c.length;
          if (bytes > maxBytes) return res.destroy(new Error("response too large"));
          chunks.push(c);
        });
        res.on("end", () => resolve({ status: res.statusCode, text: Buffer.concat(chunks).toString("utf8"), location: res.headers.location || "", retryAfter: res.headers["retry-after"] || "" }));
      }
    );
    req.on("timeout", () => req.destroy(new Error(`timeout after ${timeoutMs}ms`)));
    req.on("error", reject);
    if (signal) {
      const onAbort = () => req.destroy(new Error(signal.reason?.name === "TimeoutError" ? "request timed out" : "aborted"));
      if (signal.aborted) onAbort();
      else {
        signal.addEventListener("abort", onAbort, { once: true });
        req.once("close", () => signal.removeEventListener("abort", onAbort));
      }
    }
    if (body) req.write(body);
    req.end();
  });
}
