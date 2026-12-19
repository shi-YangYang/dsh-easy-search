/**
 * Control-panel settings contract: defaults, allowed tools, validation and
 * normalization shared by the Host schema, bridge and client.
 */
import {
  ALL_ENGINE_IDS, DEFAULT_ENABLED_ENGINES, DEFAULT_FALLBACK_ORDER,
  DEFAULT_ZH_POOL, DEFAULT_EN_POOL, SEARCH_MODES, isKnownEngine,
} from "../engines/catalog.js";
import { normalizeFallbackOrder } from "./routing.js";
import { normalizeDomainList } from "../domain_filter.js";

export const SETTINGS_NS = "easy-search";

export const TOOL_IDS = Object.freeze([
  "advanced_search",
  "multi_search",
  "platform_search",
  "video_search",
  "weather",
  "free_search_test",
  "research",
  "cache_search",
  "domain_search",
  "scholar_fulltext",
  "scholar_citations",
]);

export const LANGUAGES = Object.freeze(["zh", "en", "ja", "de", "fr", "es", "ru", "ko"]);
export const BING_MARKETS = Object.freeze([
  "", "zh-CN", "zh-TW", "en-US", "en-GB", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES", "ru-RU",
]);

export const DEFAULT_SETTINGS = Object.freeze({
  provider: "auto",
  enabledEngines: Object.freeze([...DEFAULT_ENABLED_ENGINES]),
  fallbackOrder: Object.freeze([...DEFAULT_FALLBACK_ORDER]),
  zhPool: Object.freeze([...DEFAULT_ZH_POOL]),
  enPool: Object.freeze([...DEFAULT_EN_POOL]),
  disabledTools: Object.freeze([]),
  toolbox: false,
  lang: "zh",
  uiLang: "",
  promptLanguage: "en",
  promptToolsLang: "",
  safeSearch: "off",
  bingMarket: "",
  searxngInstances: Object.freeze([]),
  degoogInstances: Object.freeze([]),
  blockedDomains: Object.freeze([]),
  cache: true,
  cacheTtl: 5,
  multiMaxEngines: 4,
  multiMinSources: 2,
  multiMaxResults: 20,
  searchBudgetMs: 30000,
  browserFetch: true,
  browserPath: "",
  browserProxy: "system",
  extract: "off",
  allowFakeIpCidrs: Object.freeze([]),
  parallelFetch: "off",
  searchProxy: "",
  sidebarEntry: true,
  slashCommands: true,
  webIntegration: true,
});

/** Fields saved through settings.mutate (must be declared `.volatile` in Config). */
export const VOLATILE_KEYS = Object.freeze(
  Object.keys(DEFAULT_SETTINGS).filter((key) => key !== "toolbox")
);

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function stringArray(value) {
  return Array.isArray(value) ? value.map((v) => String(v ?? "").trim()).filter(Boolean) : [];
}

function validInstanceUrl(value) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password;
  } catch {
    return false;
  }
}

function validProxy(value) {
  const raw = value.trim();
  if (raw === "") return true;
  try {
    const url = new URL(raw);
    return ["http:", "https:", "socks5:", "socks5h:"].includes(url.protocol);
  } catch {
    return false;
  }
}

/**
 * Validate a partial settings patch from the control panel.
 * Returns `{ patch, errors }`; unknown keys are rejected so a stale client
 * cannot silently write unsupported fields.
 */
export function validateSettingsPatch(input) {
  if (!isPlainObject(input)) return { patch: {}, errors: ["settings must be an object"] };
  const patch = {};
  const errors = [];
  const keys = new Set([...VOLATILE_KEYS, "toolbox"]);
  for (const key of Object.keys(input)) {
    if (!keys.has(key)) errors.push(`unknown setting: ${key}`);
  }
  const pick = (key) => input[key];
  const has = (key) => Object.prototype.hasOwnProperty.call(input, key);

  if (has("provider")) {
    const value = String(pick("provider") ?? "").trim().toLowerCase();
    if (!SEARCH_MODES.includes(value)) errors.push("provider must be auto, multi, or a known engine id");
    else patch.provider = value;
  }
  if (has("enabledEngines")) {
    if (!Array.isArray(pick("enabledEngines"))) errors.push("enabledEngines must be an array");
    else {
      const ids = [...new Set(stringArray(pick("enabledEngines")))];
      if (ids.some((id) => !isKnownEngine(id))) errors.push("enabledEngines contains an unknown engine");
      else patch.enabledEngines = ids;
    }
  }
  if (has("fallbackOrder")) {
    if (!Array.isArray(pick("fallbackOrder"))) errors.push("fallbackOrder must be an array");
    else {
      const ids = stringArray(pick("fallbackOrder"));
      if (ids.some((id) => !isKnownEngine(id))) errors.push("fallbackOrder contains an unknown engine");
      else {
        const seen = new Set(ids);
        patch.fallbackOrder = [...new Set(ids), ...ALL_ENGINE_IDS.filter((id) => !seen.has(id))];
      }
    }
  }
  for (const key of ["zhPool", "enPool"]) {
    if (!has(key)) continue;
    const ids = stringArray(pick(key));
    if (ids.some((id) => !isKnownEngine(id))) errors.push(`${key} contains an unknown engine`);
    else patch[key] = [...new Set(ids)];
  }
  if (has("disabledTools")) {
    const ids = stringArray(pick("disabledTools"));
    if (!Array.isArray(pick("disabledTools")) || ids.some((id) => !TOOL_IDS.includes(id))) {
      errors.push("disabledTools contains an unknown tool");
    } else patch.disabledTools = [...new Set(ids)];
  }
  if (has("toolbox")) {
    if (typeof pick("toolbox") !== "boolean") errors.push("toolbox must be boolean");
    else patch.toolbox = pick("toolbox");
  }
  for (const key of ["cache", "browserFetch", "sidebarEntry", "slashCommands", "webIntegration"]) {
    if (!has(key)) continue;
    if (typeof pick(key) !== "boolean") errors.push(`${key} must be boolean`);
    else patch[key] = pick(key);
  }
  if (has("lang")) {
    const value = String(pick("lang") ?? "").trim().toLowerCase();
    if (!LANGUAGES.includes(value)) errors.push("lang is not supported");
    else patch.lang = value;
  }
  for (const key of ["uiLang", "promptToolsLang"]) {
    if (!has(key)) continue;
    const value = String(pick(key) ?? "").trim().toLowerCase();
    if (!["", "zh", "en"].includes(value)) errors.push(`${key} must be empty, zh or en`);
    else patch[key] = value;
  }
  if (has("promptLanguage")) {
    const value = String(pick("promptLanguage") ?? "").trim().toLowerCase();
    if (!["zh", "en"].includes(value)) errors.push("promptLanguage must be zh or en");
    else patch.promptLanguage = value;
  }
  if (has("safeSearch")) {
    const value = String(pick("safeSearch") ?? "").trim().toLowerCase();
    if (!["off", "moderate", "strict"].includes(value)) errors.push("safeSearch must be off, moderate or strict");
    else patch.safeSearch = value;
  }
  if (has("bingMarket")) {
    const value = String(pick("bingMarket") ?? "").trim();
    if (!BING_MARKETS.includes(value)) errors.push("bingMarket is not supported");
    else patch.bingMarket = value;
  }
  for (const key of ["searxngInstances", "degoogInstances"]) {
    if (!has(key)) continue;
    if (!Array.isArray(pick(key))) {
      errors.push(`${key} must be an array`);
      continue;
    }
    const urls = stringArray(pick(key)).map((value) => value.replace(/\/+$/, ""));
    if (urls.some((value) => !validInstanceUrl(value))) errors.push(`${key} contains an invalid URL`);
    else patch[key] = [...new Set(urls)].slice(0, 12);
  }
  if (has("blockedDomains")) {
    if (!Array.isArray(pick("blockedDomains"))) errors.push("blockedDomains must be an array");
    else patch.blockedDomains = normalizeDomainList(pick("blockedDomains"));
  }
  if (has("allowFakeIpCidrs")) {
    if (!Array.isArray(pick("allowFakeIpCidrs"))) errors.push("allowFakeIpCidrs must be an array");
    else patch.allowFakeIpCidrs = stringArray(pick("allowFakeIpCidrs")).slice(0, 16);
  }
  if (has("cacheTtl")) {
    const n = Number(pick("cacheTtl"));
    if (!Number.isInteger(n) || n < 0 || n > 60) errors.push("cacheTtl must be an integer from 0 to 60");
    else patch.cacheTtl = n;
  }
  if (has("multiMaxEngines")) {
    const n = Number(pick("multiMaxEngines"));
    if (!Number.isInteger(n) || n < 1 || n > 18) errors.push("multiMaxEngines must be an integer from 1 to 18");
    else patch.multiMaxEngines = n;
  }
  if (has("multiMinSources")) {
    const n = Number(pick("multiMinSources"));
    if (!Number.isInteger(n) || n < 1 || n > 10) errors.push("multiMinSources must be an integer from 1 to 10");
    else patch.multiMinSources = n;
  }
  if (has("multiMaxResults")) {
    const n = Number(pick("multiMaxResults"));
    if (!Number.isInteger(n) || n < 1 || n > 100) errors.push("multiMaxResults must be an integer from 1 to 100");
    else patch.multiMaxResults = n;
  }
  if (has("searchBudgetMs")) {
    const n = Number(pick("searchBudgetMs"));
    if (!Number.isInteger(n) || n < 1000 || n > 120000) errors.push("searchBudgetMs must be an integer from 1000 to 120000");
    else patch.searchBudgetMs = n;
  }
  if (has("parallelFetch")) {
    const value = String(pick("parallelFetch") ?? "").trim().toLowerCase();
    if (!["off", "keyless"].includes(value)) errors.push("parallelFetch must be off or keyless");
    else patch.parallelFetch = value;
  }
  if (has("browserProxy")) {
    const value = String(pick("browserProxy") ?? "").trim().toLowerCase();
    if (!["system", "direct", "follow"].includes(value)) errors.push("browserProxy must be system, direct or follow");
    else patch.browserProxy = value;
  }
  if (has("extract")) {
    const value = String(pick("extract") ?? "").trim().toLowerCase();
    if (!["off", "simple"].includes(value)) errors.push("extract must be off or simple");
    else patch.extract = value;
  }
  if (has("browserPath")) {
    const value = String(pick("browserPath") ?? "").trim();
    if (value.length > 512) errors.push("browserPath is too long");
    else patch.browserPath = value;
  }
  if (has("searchProxy")) {
    const value = String(pick("searchProxy") ?? "").trim();
    if (!validProxy(value)) errors.push("searchProxy must be an http(s) or socks5 URL");
    else patch.searchProxy = value;
  }
  return { patch, errors };
}

/** Convert a validated patch to settings.mutate path operations. */
export function patchToOps(patch) {
  return Object.entries(patch)
    .filter(([key]) => VOLATILE_KEYS.includes(key))
    .map(([key, value]) => ({ op: "set", path: [key], value }));
}

/** Settings for a full reset, excluding the non-volatile toolbox flag. */
export function resetOps() {
  return VOLATILE_KEYS.map((key) => ({ op: "set", path: [key], value: DEFAULT_SETTINGS[key] }));
}

export function normalizeToolIds(value) {
  return [...new Set(Array.isArray(value) ? value.map(String).filter((id) => TOOL_IDS.includes(id)) : [])];
}

export function engineSettingsDefaults() {
  return {
    provider: DEFAULT_SETTINGS.provider,
    enabledEngines: [...DEFAULT_SETTINGS.enabledEngines],
    fallbackOrder: [...DEFAULT_SETTINGS.fallbackOrder],
    zhPool: [...DEFAULT_SETTINGS.zhPool],
    enPool: [...DEFAULT_SETTINGS.enPool],
  };
}

export function orderFallback(id, direction, currentOrder) {
  const order = normalizeFallbackOrder(currentOrder);
  const index = order.indexOf(id);
  if (index < 0) return order;
  const swap = direction === "up" ? index - 1 : index + 1;
  if (swap < 0 || swap >= order.length) return order;
  [order[index], order[swap]] = [order[swap], order[index]];
  return order;
}
