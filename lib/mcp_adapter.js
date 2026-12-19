/**
 * Small helpers for reading streamable-HTTP MCP responses used by a few
 * keyless search/fetch engines. Network transport lives in proxyFetch.
 * Supports plain JSON and SSE `data:` frames; validates the envelope shape.
 */

/**
 * Parse a JSON-RPC response body, accepting either plain JSON or SSE frames.
 * @param {string} rawText
 * @returns {object|null} JSON-RPC envelope, or null when nothing parses.
 */
export function parseMcpResponseText(rawText) {
  if (typeof rawText !== "string" || rawText.length === 0) return null;
  const direct = tryJson(rawText);
  if (direct) return direct;

  // SSE: blank-line separated events; data lines inside an event join with \n.
  const events = rawText.split(/\r?\n\r?\n/);
  const payloads = [];
  for (const event of events) {
    const dataLines = [];
    for (const line of event.split(/\r?\n/)) {
      if (line.startsWith("data:")) dataLines.push(line.slice(5).replace(/^ /, ""));
    }
    if (dataLines.length > 0) payloads.push(dataLines.join("\n"));
  }
  // Some servers send one data line per event without blank separators.
  if (payloads.length === 0) {
    for (const line of rawText.split(/\r?\n/)) {
      if (line.startsWith("data:")) payloads.push(line.slice(5).replace(/^ /, ""));
    }
  }
  let fallback = null;
  for (const payload of payloads) {
    const parsed = tryJson(payload);
    if (!parsed || typeof parsed !== "object") continue;
    if (parsed.result !== undefined || parsed.error !== undefined) return parsed;
    fallback = fallback ?? parsed;
  }
  return fallback;
}

function tryJson(text) {
  try {
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

/** Return the first text item of an MCP CallToolResult content array. */
export function mcpContentText(result) {
  if (!result || !Array.isArray(result.content)) return "";
  const item = result.content.find((entry) => entry && entry.type === "text" && typeof entry.text === "string");
  return item ? item.text : "";
}
