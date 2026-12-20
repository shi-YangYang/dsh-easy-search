/**
 * Authenticated same-origin HTTP bridge for the Easy-Search control panel.
 * Mounted under /api/easy-search/*. Every route verifies the Host/Origin
 * fence and delegates authentication to DSH's connection service.
 */
import {
  SETTINGS_NS, DEFAULT_SETTINGS, TOOL_IDS, validateSettingsPatch,
  patchToOps, resetOps,
} from "./settings.js";
import {
  planProviderChoice, manualProviderSettingsOps, providerSelection,
  describeIntegration, OWN_PROVIDER_ID,
} from "./web_integration.js";
import { ALL_ENGINE_IDS, ENGINES } from "../engines/catalog.js";
import { clearAll as clearResearchCache, countFreshForConfig } from "../cache.js";
import { PACKAGE_VERSION } from "../version.js";

export const BRIDGE_PREFIX = "/api/easy-search";
const MAX_JSON_BODY_BYTES = 64 * 1024;

export function parseAuthority(authority) {
  try {
    return new URL(`http://${authority}`);
  } catch {
    return null;
  }
}

export function isLoopbackAddress(address) {
  const value = String(address ?? "");
  return value === "127.0.0.1" || value === "::1" || value === "::ffff:127.0.0.1" || /^127\./.test(value);
}

export function isLoopbackHostname(hostname) {
  if (hostname === "localhost" || hostname === "[::1]" || hostname === "::1") return true;
  const parts = hostname.split(".");
  return parts.length === 4 && parts[0] === "127" && parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
}

function matchesTrustedAuthority(hostUrl, entry) {
  const entryUrl = parseAuthority(entry);
  if (entryUrl === null) return false;
  return entryUrl.port === "" ? entryUrl.hostname === hostUrl.hostname : entryUrl.host === hostUrl.host;
}

/**
 * Host/Origin fence: reject cross-site requests, require a matching Origin when
 * present, and only accept loopback, explicitly trusted authorities, or the
 * directly bound local address.
 */
export function isBridgeRequestAllowed(request, trust = { hosts: [], publicHost: "" }) {
  const host = request?.headers?.host;
  if (typeof host !== "string") return false;
  const hostUrl = parseAuthority(host);
  if (hostUrl === null) return false;
  if (request.headers["sec-fetch-site"] === "cross-site") return false;
  const origin = request.headers.origin;
  if (origin !== undefined) {
    try {
      if (new URL(origin).host !== hostUrl.host) return false;
    } catch {
      return false;
    }
  }
  if (isLoopbackHostname(hostUrl.hostname)) return isLoopbackAddress(request.socket?.remoteAddress);
  const hosts = Array.isArray(trust?.hosts) ? trust.hosts : [];
  if (hosts.some((entry) => matchesTrustedAuthority(hostUrl, entry))) return true;
  if (trust?.publicHost && matchesTrustedAuthority(hostUrl, trust.publicHost)) return true;
  const localAddress = request.socket?.localAddress;
  if (typeof localAddress === "string" && localAddress !== "0.0.0.0" && localAddress !== "::") {
    const local = parseAuthority(localAddress.includes(":") ? `[${localAddress}]` : localAddress);
    if (local !== null && local.hostname === hostUrl.hostname) return true;
  }
  return false;
}

/** Ask DSH's connection service whether a request is authenticated. */
export function bridgeAuthRejection(request, connection) {
  if (connection === undefined || connection === null) return 503;
  if (typeof connection.admit === "function") {
    try {
      const admission = connection.admit(request);
      if (admission && typeof admission === "object" && "rejection" in admission) return admission.rejection;
      if (admission && typeof admission === "object" && "peer" in admission) return undefined;
      return 503;
    } catch {
      return 503;
    }
  }
  if (typeof connection.requestRejection !== "function") return 503;
  try {
    return connection.requestRejection(request) ?? undefined;
  } catch {
    return 503;
  }
}

function writeJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "referrer-policy": "no-referrer",
  });
  res.end(payload);
}

async function readJsonBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > MAX_JSON_BODY_BYTES) return undefined;
    chunks.push(buffer);
  }
  if (size === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return undefined;
  }
}

/** Build the complete JSON state read by the control panel. */
export function buildStateView({ settingsValue, descriptor, web, searchService, providers, version }) {
  const value = { ...DEFAULT_SETTINGS, ...(settingsValue ?? {}) };
  const searchProvider = providerSelection(web, "searchProvider").current;
  const fetchProvider = providerSelection(web, "fetchProvider").current;
  const integration = describeIntegration({ search: searchProvider, fetch: fetchProvider });
  return {
    version,
    ns: SETTINGS_NS,
    revision: descriptor?.revision ?? 0,
    writable: Boolean(descriptor),
    settings: value,
    defaults: DEFAULT_SETTINGS,
    engines: ENGINES.map((meta) => {
      const diagnostic = searchService.diagnostics(value).find((entry) => entry.id === meta.id);
      return {
        ...meta,
        enabled: value.enabledEngines.includes(meta.id),
        cooling: diagnostic?.cooling ?? false,
        remainingMs: diagnostic?.remainingMs ?? 0,
        cooldownReason: diagnostic?.cooldownReason ?? "",
        stats: diagnostic?.stats ?? null,
      };
    }),
    tools: TOOL_IDS.map((id) => ({ id, enabled: !value.disabledTools.includes(id) })),
    integration,
    providers: {
      search: providers?.search ?? [],
      fetch: providers?.fetch ?? [],
    },
    ownerProviderId: OWN_PROVIDER_ID,
    cacheSize: countFreshForConfig(value),
  };
}

function bridgeGuardFactory(getConnection, trust) {
  return (req, res) => {
    if (!isBridgeRequestAllowed(req, trust)) {
      writeJson(res, 403, { ok: false, code: "bridge-forbidden", message: "request origin or host is not trusted" });
      return false;
    }
    const rejection = bridgeAuthRejection(req, getConnection());
    if (rejection !== undefined) {
      writeJson(res, rejection || 401, { ok: false, code: "bridge-unauthenticated", message: "host authentication required" });
      return false;
    }
    return true;
  };
}

/**
 * Create exact web-server routes for the control panel bridge.
 * @param {object} deps
 */
export function createBridgeRoutes({
  settings,
  configEditor = null,
  getEntry = () => undefined,
  getConfig = () => ({}),
  web = null,
  searchService,
  providers = () => ({ search: [], fetch: [] }),
  getConnection = () => undefined,
  trust = { hosts: [], publicHost: "" },
  version = PACKAGE_VERSION,
  logger = console,
}) {
  const guard = bridgeGuardFactory(getConnection, trust);

  const readState = () => {
    let descriptor;
    try {
      descriptor = settings.describe({ redactSecrets: true }).find((entry) => String(entry.ns) === SETTINGS_NS);
    } catch {}
    // settings.describe projects only volatile fields. Merge the live
    // resolved config so non-volatile fields (e.g. toolbox) stay visible.
    const settingsValue = { ...(getConfig() ?? {}), ...(descriptor?.value ?? {}) };
    return buildStateView({
      settingsValue,
      descriptor,
      web,
      searchService,
      providers: typeof providers === "function" ? providers() : providers,
      version,
    });
  };

  const saveToolbox = async (value) => {
    const entry = getEntry();
    if (!entry || !configEditor || typeof configEditor.edit !== "function") {
      throw new Error("configuration editor is unavailable; restart DSH to apply the toolbox mode");
    }
    await configEditor.edit(entry, (current) => ({ ...current, toolbox: value }));
  };

  return [
    {
      kind: "exact",
      path: `${BRIDGE_PREFIX}/state`,
      handler: async (req, res) => {
        if (!guard(req, res)) return;
        if (req.method !== "GET" && req.method !== "HEAD") {
          writeJson(res, 405, { ok: false, code: "method-not-allowed", message: "GET only" });
          return;
        }
        writeJson(res, 200, { ok: true, value: readState() });
      },
    },
    {
      kind: "exact",
      path: `${BRIDGE_PREFIX}/save`,
      handler: async (req, res) => {
        if (!guard(req, res)) return;
        if (req.method !== "POST") {
          writeJson(res, 405, { ok: false, code: "method-not-allowed", message: "POST only" });
          return;
        }
        const body = await readJsonBody(req);
        if (body === undefined || typeof body !== "object" || body === null) {
          writeJson(res, 400, { ok: false, code: "invalid-body", message: "malformed JSON body" });
          return;
        }
        const { patch, errors } = validateSettingsPatch(body.patch);
        if (errors.length > 0) {
          writeJson(res, 400, { ok: false, code: "invalid-settings", message: errors.join("; ") });
          return;
        }
        if (!body.patch || Object.keys(body.patch).length === 0) {
          writeJson(res, 400, { ok: false, code: "invalid-settings", message: "no settings provided" });
          return;
        }
        const expectedRevision = Number.isInteger(body.expectedRevision) ? body.expectedRevision : undefined;
        try {
          const toolbox = Object.prototype.hasOwnProperty.call(patch, "toolbox") ? patch.toolbox : undefined;
          const volatilePatch = { ...patch };
          delete volatilePatch.toolbox;
          const ops = patchToOps(volatilePatch);
          if (ops.length > 0) await settings.mutate(SETTINGS_NS, ops, expectedRevision);
          if (typeof searchService.syncCachePolicy === "function") {
            searchService.syncCachePolicy(readState().settings);
          }
          if (typeof toolbox === "boolean") {
            const currentToolbox = readState().settings.toolbox === true;
            if (currentToolbox !== toolbox) await saveToolbox(toolbox);
          }
          return writeJson(res, 200, { ok: true, value: readState() });
        } catch (error) {
          logger?.warn?.(`easy-search: save failed: ${error?.message ?? error}`);
          return writeJson(res, 409, {
            ok: false,
            code: error?.code === "SETTINGS_CONFLICT" ? "settings-conflict" : "save-failed",
            message: error instanceof Error ? error.message : String(error),
          });
        }
      },
    },
    {
      kind: "exact",
      path: `${BRIDGE_PREFIX}/reset`,
      handler: async (req, res) => {
        if (!guard(req, res)) return;
        if (req.method !== "POST") {
          writeJson(res, 405, { ok: false, code: "method-not-allowed", message: "POST only" });
          return;
        }
        const body = await readJsonBody(req);
        if (body === undefined) {
          writeJson(res, 400, { ok: false, code: "invalid-body", message: "malformed JSON body" });
          return;
        }
        try {
          await settings.mutate(SETTINGS_NS, resetOps(), Number.isInteger(body?.expectedRevision) ? body.expectedRevision : undefined);
          if (typeof searchService.syncCachePolicy === "function") {
            searchService.syncCachePolicy(readState().settings);
          }
          if (readState().settings.toolbox === true) await saveToolbox(false);
          writeJson(res, 200, { ok: true, value: readState() });
        } catch (error) {
          writeJson(res, 409, { ok: false, code: "reset-failed", message: error instanceof Error ? error.message : String(error) });
        }
      },
    },
    {
      kind: "exact",
      path: `${BRIDGE_PREFIX}/web-provider`,
      handler: async (req, res) => {
        if (!guard(req, res)) return;
        if (req.method !== "POST") {
          writeJson(res, 405, { ok: false, code: "method-not-allowed", message: "POST only" });
          return;
        }
        const body = await readJsonBody(req);
        if (body === undefined || typeof body !== "object" || body === null) {
          writeJson(res, 400, { ok: false, code: "invalid-body", message: "malformed JSON body" });
          return;
        }
        const allowed = new Set(["easy-search", "native"]);
        if ((body.search !== undefined && !allowed.has(body.search)) || (body.fetch !== undefined && !allowed.has(body.fetch))) {
          writeJson(res, 400, { ok: false, code: "invalid-provider", message: "search and fetch must be easy-search or native" });
          return;
        }
        const ops = planProviderChoice({ search: body.search, fetch: body.fetch });
        if (ops.length === 0) {
          writeJson(res, 200, { ok: true, value: readState() });
          return;
        }
        try {
          // Disable auto-takeover before touching the web config: changing a
          // web provider may reload this plugin, and an explicit native choice
          // must survive that reload.
          const optOut = manualProviderSettingsOps(body);
          if (optOut.length > 0) await settings.mutate(SETTINGS_NS, optOut);
          await settings.mutate("web", ops);
          writeJson(res, 200, { ok: true, value: readState() });
        } catch (error) {
          writeJson(res, 409, { ok: false, code: "provider-change-failed", message: error instanceof Error ? error.message : String(error) });
        }
      },
    },
    {
      kind: "exact",
      path: `${BRIDGE_PREFIX}/test`,
      handler: async (req, res) => {
        if (!guard(req, res)) return;
        if (req.method !== "POST") {
          writeJson(res, 405, { ok: false, code: "method-not-allowed", message: "POST only" });
          return;
        }
        const body = await readJsonBody(req);
        if (body === undefined || typeof body !== "object" || body === null) {
          writeJson(res, 400, { ok: false, code: "invalid-body", message: "malformed JSON body" });
          return;
        }
        let engines = Array.isArray(body.engines) ? body.engines.filter((id) => ALL_ENGINE_IDS.includes(id)) : null;
        if (engines !== null && engines.length === 0) engines = null;
        const query = typeof body.query === "string" && body.query.trim() ? body.query.trim().slice(0, 200) : "DeepSeek Harness";
        const timeRange = typeof body.timeRange === "string" ? body.timeRange.slice(0, 32) : undefined;
        try {
          const result = await searchService.runTest({ engines, query, timeRange });
          writeJson(res, 200, { ok: true, value: result });
        } catch (error) {
          writeJson(res, 200, { ok: false, code: "test-failed", message: error instanceof Error ? error.message : String(error) });
        }
      },
    },
    {
      kind: "exact",
      path: `${BRIDGE_PREFIX}/cache/clear`,
      handler: async (req, res) => {
        if (!guard(req, res)) return;
        if (req.method !== "POST") {
          writeJson(res, 405, { ok: false, code: "method-not-allowed", message: "POST only" });
          return;
        }
        clearResearchCache();
        searchService.clearCache();
        writeJson(res, 200, { ok: true, value: readState() });
      },
    },
  ];
}
