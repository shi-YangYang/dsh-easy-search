/**
 * Pure routing, pool and merged-result helpers. No I/O and no DSH imports.
 */
import {
  ALL_ENGINE_IDS, DEFAULT_ENABLED_ENGINES, DEFAULT_FALLBACK_ORDER,
  DEFAULT_ZH_POOL, DEFAULT_EN_POOL, isKnownEngine, isTimeEngine,
} from "../engines/catalog.js";
import { classifyIntent, preferForIntent } from "../intent.js";

const CJK_RE = /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/;

export function isCjkQuery(query) {
  return CJK_RE.test(String(query ?? ""));
}

export function normalizeEnabledEngines(value) {
  if (!Array.isArray(value)) return [...DEFAULT_ENABLED_ENGINES];
  return [...new Set(value.filter(isKnownEngine))];
}

export function normalizeFallbackOrder(value) {
  const configured = Array.isArray(value) ? value.filter(isKnownEngine) : [];
  const unique = [...new Set(configured)];
  if (unique.length === 0) return [...DEFAULT_FALLBACK_ORDER];
  return [...unique, ...DEFAULT_FALLBACK_ORDER.filter((id) => !unique.includes(id))];
}

export function hasCustomFallbackOrder(value) {
  if (!Array.isArray(value) || value.length === 0) return false;
  const normalized = normalizeFallbackOrder(value);
  return normalized.some((id, index) => id !== DEFAULT_FALLBACK_ORDER[index]);
}

export function enabledEnginesInOrder(cfg = {}) {
  const enabled = new Set(normalizeEnabledEngines(cfg.enabledEngines));
  return normalizeFallbackOrder(cfg.fallbackOrder).filter((id) => enabled.has(id));
}

function languagePool(query, enabled, cfg) {
  const fallback = isCjkQuery(query) ? DEFAULT_ZH_POOL : DEFAULT_EN_POOL;
  const configured = isCjkQuery(query) ? cfg.zhPool : cfg.enPool;
  const ids = Array.isArray(configured) ? configured.filter(isKnownEngine) : [];
  const pool = ids.length > 0 ? ids : fallback;
  return pool.filter((id) => enabled.has(id));
}

/**
 * Order the enabled engines for one query. Auto mode starts with the language
 * pool, applies light intent reordering, then appends the remaining enabled
 * engines in the user's fallback order. With a time window, time-capable
 * engines are promoted ahead of the rest.
 */
export function routeEngines(query, cfg = {}, { timeRange = false } = {}) {
  const enabled = enabledEnginesInOrder(cfg);
  const enabledSet = new Set(enabled);
  const custom = hasCustomFallbackOrder(cfg.fallbackOrder);
  let head = languagePool(query, enabledSet, cfg);
  if (!custom) head = preferForIntent(head, classifyIntent(query));
  let ordered;
  if (timeRange) {
    const timeHead = head.filter(isTimeEngine);
    const timeRest = enabled.filter((id) => isTimeEngine(id) && !timeHead.includes(id));
    const nonTime = head.filter((id) => !isTimeEngine(id));
    ordered = [...timeHead, ...timeRest, ...nonTime];
  } else {
    ordered = [...head];
  }
  const rest = enabled.filter((id) => !ordered.includes(id));
  return [...new Set([...ordered, ...rest])];
}

/**
 * Build the chain for an explicit preferred engine/mode. A disabled preferred
 * engine is skipped; a time window promotes time-capable engines ahead.
 */
export function chainForPreference(preferred, query, cfg = {}, { timeRange = false } = {}) {
  if (preferred === "auto") return { chain: routeEngines(query, cfg, { timeRange }), reason: null };
  const enabled = enabledEnginesInOrder(cfg);
  const enabledSet = new Set(enabled);
  if (preferred === "multi") return { chain: routeEngines(query, cfg, { timeRange }), reason: null };
  const available = enabledSet.has(preferred);
  const degoogReady = Array.isArray(cfg.degoogInstances) && cfg.degoogInstances.some((v) => String(v ?? "").trim() !== "");
  const skipDegoog = (id) => id === "degoog" && !degoogReady && id !== preferred;
  let chain;
  let reason = null;
  if (!available) reason = "disabled";
  if (timeRange) {
    const promoted = available && isTimeEngine(preferred) ? [preferred] : [];
    const rest = enabled.filter((id) => id !== preferred && isTimeEngine(id));
    const tail = enabled.filter((id) => !isTimeEngine(id) && id !== preferred);
    chain = [...promoted, ...rest, ...tail];
    if (available && !isTimeEngine(preferred)) reason = "time-filter";
  } else if (available) {
    chain = [preferred, ...enabled.filter((id) => id !== preferred)];
  } else {
    chain = enabled.slice();
  }
  chain = chain.filter((id) => !skipDegoog(id));
  return { chain: [...new Set(chain)], reason };
}

const MULTI_PART_SUFFIXES = new Set([
  "com.cn", "net.cn", "org.cn", "gov.cn", "edu.cn", "ac.cn",
  "com.hk", "org.hk", "net.hk", "edu.hk", "gov.hk",
  "com.tw", "org.tw", "net.tw", "edu.tw", "gov.tw",
  "co.jp", "or.jp", "ne.jp", "ac.jp", "go.jp",
  "co.kr", "or.kr", "ne.kr", "go.kr", "re.kr",
  "co.uk", "org.uk", "ac.uk", "gov.uk", "me.uk", "net.uk", "sch.uk",
  "com.au", "net.au", "org.au", "edu.au", "gov.au",
  "co.nz", "net.nz", "org.nz", "govt.nz", "ac.nz",
  "co.za", "org.za", "net.za", "gov.za",
  "co.in", "net.in", "org.in", "gov.in", "ac.in",
  "com.sg", "com.my", "com.ph", "com.pk", "com.vn", "co.th", "co.id",
  "com.br", "com.mx", "com.ar", "com.tr", "com.ua", "com.pl", "com.ru",
  "co.il", "com.sa", "com.eg", "com.ng", "co.ke",
]);

/** Registrable domain approximation (eTLD+1) used for source diversity. */
export function domainOf(url) {
  const raw = String(url ?? "").trim();
  if (!raw) return "";
  let host;
  try {
    host = new URL(raw).hostname.toLowerCase();
  } catch {
    return raw.toLowerCase();
  }
  host = host.replace(/\.+$/, "").replace(/^www\./, "");
  if (!host) return "";
  if (!host.includes(".") || host.includes(":") || /^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return host;
  const parts = host.split(".");
  if (parts.length <= 2) return host;
  const last2 = parts.slice(-2).join(".");
  return MULTI_PART_SUFFIXES.has(last2) ? parts.slice(-3).join(".") : last2;
}

function publishedTs(value) {
  const ts = Date.parse(String(value ?? ""));
  return Number.isFinite(ts) ? ts : 0;
}

/**
 * Interleave results by registrable domain so the top of the list reflects
 * multiple sites. Ordering is deterministic and never removes sources.
 */
export function rankMergedResults(items, { appliesFreshness = false } = {}) {
  const list = Array.isArray(items) ? items.slice() : [];
  if (list.length <= 1) return list;
  const withinKey = (x) => [
    appliesFreshness ? -publishedTs(x?.publishedAt) : 0,
    Number(x?.order) || 0,
    -(Number(x?.corroboration) || 0),
  ];
  const cmp = (a, b) => {
    const ka = withinKey(a);
    const kb = withinKey(b);
    for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i];
    return 0;
  };
  const byDomain = new Map();
  for (const item of list) {
    const key = String(item?.domain ?? "");
    if (!byDomain.has(key)) byDomain.set(key, []);
    byDomain.get(key).push(item);
  }
  const groups = [...byDomain.values()];
  for (const group of groups) group.sort(cmp);
  groups.sort((a, b) => cmp(a[0], b[0]));
  const out = [];
  const longest = groups.reduce((max, g) => Math.max(max, g.length), 0);
  for (let round = 0; round < longest; round++) {
    for (const group of groups) if (round < group.length) out.push(group[round]);
  }
  return out;
}

export function allKnownEngines() {
  return [...ALL_ENGINE_IDS];
}
