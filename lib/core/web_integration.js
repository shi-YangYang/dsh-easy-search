/**
 * Pure planning helpers for integrating with DSH's ctx.web provider selection.
 * The plugin takes over only factory defaults or legacy ids from earlier
 * versions of this plugin; explicit third-party and native provider picks are
 * always respected.
 */

export const OWN_PROVIDER_ID = "easy-search";
export const NATIVE_HTTP_PROVIDER_ID = "http";
const LEGACY_SEARCH_IDS = new Set(["ddg"]);
const LEGACY_FETCH_IDS = new Set(["http", "fs-quality-fetch"]);
const NATIVE_SEARCH_IDS = new Set(["deepseek-search-api"]);

/** Read the live provider id from either the volatile Config ref or legacy service properties. */
export function providerSelection(web, key) {
  const ref = web?.config?.[key];
  if (ref !== undefined && ref !== null && typeof ref.get === "function") {
    return { ref, current: ref.get() };
  }
  const legacyKey = key === "searchProvider" ? "searchProviderId" : "fetchProviderId";
  return { ref: null, current: web?.[legacyKey] };
}

function blank(value) {
  return value === undefined || value === null || String(value).trim() === "";
}

export function shouldTakeOverSearch(current) {
  if (blank(current)) return true;
  return LEGACY_SEARCH_IDS.has(String(current).trim());
}

export function shouldTakeOverFetch(current) {
  if (blank(current)) return true;
  return LEGACY_FETCH_IDS.has(String(current).trim());
}

export function isNativeSearchProvider(id) {
  return NATIVE_SEARCH_IDS.has(String(id ?? "").trim());
}

/**
 * Settings operations that point default or legacy provider selections at
 * this plugin. Returns an empty array when both selections are already
 * explicit or already ours.
 */
export function planAutoTakeover(web) {
  const search = providerSelection(web, "searchProvider").current;
  const fetch = providerSelection(web, "fetchProvider").current;
  const ops = [];
  if (search !== OWN_PROVIDER_ID && shouldTakeOverSearch(search)) {
    ops.push({ op: "set", path: ["searchProvider"], value: OWN_PROVIDER_ID });
  }
  if (fetch !== OWN_PROVIDER_ID && shouldTakeOverFetch(fetch)) {
    ops.push({ op: "set", path: ["fetchProvider"], value: OWN_PROVIDER_ID });
  }
  return ops;
}

/** Auto-takeover only while the user has not made an explicit panel choice. */
export function planAutoIntegration(web, config = {}) {
  if (config?.webIntegration === false) return [];
  return planAutoTakeover(web);
}

/**
 * Explicit choice from the control panel:
 *   - search "easy-search" sets our provider; "native" removes the override so
 *     DSH selects its own provider by model route.
 *   - fetch "easy-search" sets our provider; "native" restores DSH's anonymous
 *     HTTP provider.
 */
export function planProviderChoice({ search, fetch } = {}) {
  const ops = [];
  if (search === OWN_PROVIDER_ID) {
    ops.push({ op: "set", path: ["searchProvider"], value: OWN_PROVIDER_ID });
  } else if (search === "native") {
    ops.push({ op: "unset", path: ["searchProvider"] });
  }
  if (fetch === OWN_PROVIDER_ID) {
    ops.push({ op: "set", path: ["fetchProvider"], value: OWN_PROVIDER_ID });
  } else if (fetch === "native") {
    ops.push({ op: "set", path: ["fetchProvider"], value: NATIVE_HTTP_PROVIDER_ID });
  }
  return ops;
}

/**
 * Any explicit choice from the control panel disables future automatic
 * takeover, so choosing native stays native across plugin reloads and
 * restarts. Reconnecting one side remains an explicit, persistent action.
 */
export function manualProviderSettingsOps({ search, fetch } = {}) {
  if (search === undefined && fetch === undefined) return [];
  return [{ op: "set", path: ["webIntegration"], value: false }];
}

/** Human-readable integration status for the control panel. */
export function describeIntegration({ search, fetch, ownId = OWN_PROVIDER_ID } = {}) {
  const searchOwn = search === ownId;
  const fetchOwn = fetch === ownId;
  return {
    searchProvider: search ?? null,
    fetchProvider: fetch ?? null,
    searchIntegrated: searchOwn,
    fetchIntegrated: fetchOwn,
    searchState: searchOwn ? "integrated" : blank(search) ? "native-auto" : isNativeSearchProvider(search) ? "native" : "external",
    fetchState: fetchOwn ? "integrated" : blank(fetch) || fetch === NATIVE_HTTP_PROVIDER_ID ? "native" : "external",
    fullyIntegrated: searchOwn && fetchOwn,
  };
}
