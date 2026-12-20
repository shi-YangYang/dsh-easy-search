/**
 * dsh-easy-search Host entry.
 *
 * Registers free search and fetch providers on DSH's ctx.web seam, wires the
 * native web_search/web_fetch tools to them, adds free research tools, and
 * serves the authenticated control-panel bridge.
 */
import path from "node:path";
import os from "node:os";
import z from "@deepseek-ai/schemastery";
import { createSearchService } from "./core/search.js";
import { createFetchProvider } from "./core/fetch.js";
import {
  OWN_PROVIDER_ID, planAutoIntegration,
} from "./core/web_integration.js";
import { SETTINGS_NS, TOOL_IDS, VOLATILE_KEYS } from "./core/settings.js";
import { createBridgeRoutes } from "./core/bridge.js";
import { registerCoreTools, wrapUntrustedBlock } from "./core/tools.js";
import { registerResearchTools } from "./research.js";
import { registerDomainSearchTool } from "./vertical.js";
import { registerScholarFulltextTool } from "./scholar_fulltext_tool.js";
import { registerScholarCitationsTool } from "./scholar_citations_tool.js";
import { buildSystemPrompt, promptLanguageOf, localizedEffect } from "./prompt_i18n.js";
import {
  EXTRA_SEARCH, createToolbox, defineExtraSearch, toolboxModes,
} from "./toolbox.js";
import {
  ALL_ENGINE_IDS, DEFAULT_ENABLED_ENGINES, DEFAULT_FALLBACK_ORDER,
  DEFAULT_ZH_POOL, DEFAULT_EN_POOL, SEARCH_MODES,
} from "./engines/catalog.js";
import { setSearchProxyResolver } from "./proxy_fetch.js";
import { PACKAGE_VERSION } from "./version.js";

export const name = "easy-search";
export { PACKAGE_VERSION };
export const inject = ["web", "settings", "tools", "systemPrompt"];

const Config = z.object({
  provider: z.string().default("auto").volatile(),
  enabledEngines: z.array(z.string()).default([...DEFAULT_ENABLED_ENGINES]).volatile(),
  fallbackOrder: z.array(z.string()).default([...DEFAULT_FALLBACK_ORDER]).volatile(),
  zhPool: z.array(z.string()).default([...DEFAULT_ZH_POOL]).volatile(),
  enPool: z.array(z.string()).default([...DEFAULT_EN_POOL]).volatile(),
  disabledTools: z.array(z.string()).default([]).volatile(),
  toolbox: z.boolean().default(false),
  lang: z.string().default("zh").volatile(),
  uiLang: z.string().default("").volatile(),
  promptLanguage: z.string().default("en").volatile(),
  promptToolsLang: z.string().default("").volatile(),
  safeSearch: z.string().default("off").volatile(),
  bingMarket: z.string().default("").volatile(),
  searxngInstances: z.array(z.string()).default([]).volatile(),
  degoogInstances: z.array(z.string()).default([]).volatile(),
  blockedDomains: z.array(z.string()).default([]).volatile(),
  cache: z.boolean().default(true).volatile(),
  cacheTtl: z.number().default(5).volatile(),
  multiMaxEngines: z.number().default(4).volatile(),
  multiMinSources: z.number().default(2).volatile(),
  multiMaxResults: z.number().default(20).volatile(),
  searchBudgetMs: z.number().default(30000).volatile(),
  browserFetch: z.boolean().default(true).volatile(),
  browserPath: z.string().default("").volatile(),
  extract: z.string().default("off").volatile(),
  allowFakeIpCidrs: z.array(z.string()).default([]).volatile(),
  parallelFetch: z.string().default("off").volatile(),
  searchProxy: z.string().default("").volatile(),
  webIntegration: z.boolean().default(true).volatile(),
});

export { Config, ALL_ENGINE_IDS, SEARCH_MODES, VOLATILE_KEYS };

/** Unwrap Cordis volatile Config refs into a plain snapshot. */
export function resolveConfig(config) {
  if (config === null || typeof config !== "object") return {};
  const out = {};
  for (const [key, value] of Object.entries(config)) {
    out[key] = value !== null && typeof value === "object" && typeof value.get === "function" ? value.get() : value;
  }
  return out;
}

function dshHomeDir() {
  return process.env.DSH_HOME || path.join(os.homedir(), ".dsh");
}

function normalizeDisabledTools(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((id) => String(id ?? "").trim()).filter((id) => TOOL_IDS.includes(id)))];
}

function rememberTrustedHosts(value, trust) {
  if (!Array.isArray(value)) return;
  for (const entry of value) {
    if (typeof entry === "string" && entry.trim() !== "") trust.hosts.add(entry.trim());
  }
}

function advertisedHostOf(webApp) {
  try {
    const url = webApp?.getAdvertisedUrl?.();
    return typeof url === "string" && url.trim() !== "" ? new URL(url).host : "";
  } catch {
    return "";
  }
}

/**
 * Settings writes run through the HMR transaction queue. During plugin
 * startup this callback is still inside the startup HMR transaction, and
 * calling settings.mutate there is rejected as a nested transaction. Run the
 * initial write outside that async context when the HMR service exposes one;
 * if the runtime has no HMR service, run it directly.
 */
function outsideHmrTransaction(ctx, callback) {
  try {
    const hmr = typeof ctx.get === "function" ? ctx.get("hmr") : undefined;
    const executing = hmr?.executing;
    if (executing && typeof executing.exit === "function") {
      return executing.exit(callback);
    }
  } catch {}
  return callback();
}

export function composeInjectedPrompt(cfg) {
  const disabled = new Set(normalizeDisabledTools(cfg?.disabledTools));
  const toolIds = TOOL_IDS.filter((id) => !disabled.has(id));
  if (cfg?.toolbox === true && toolboxModes([...disabled]).length > 0) toolIds.push(EXTRA_SEARCH);
  return buildSystemPrompt(cfg, toolIds);
}

export function apply(ctx, config) {
  const logger = ctx.logger ?? console;
  const current = () => resolveConfig(config);
  const toolEnabled = (id) => !normalizeDisabledTools(current().disabledTools).includes(id);

  setSearchProxyResolver(() => current().searchProxy);
  ctx.effect(() => () => setSearchProxyResolver(null), "easy-search: proxy resolver");

  const cooldownPath = process.env.EASY_SEARCH_COOLDOWN_FILE || path.join(dshHomeDir(), "easy-search-cooldowns.json");
  const searchService = createSearchService({ getConfig: current, logger, cooldownPath });

  const provider = {
    id: OWN_PROVIDER_ID,
    title: "Easy-Search（免费多引擎）",
    description: {
      en: "Free multi-engine web search with automatic routing, fallback and time filters. Runs entirely on keyless public tiers; no API key or payment.",
      zh: "免费多引擎网页搜索：智能路由、自动回退、时间过滤。全部使用免 Key 公共额度，无需 API Key，也不会产生费用。",
    },
    available() {
      return true;
    },
    ready() {
      return true;
    },
    search(request, signal) {
      return searchService.search(request, signal);
    },
  };
  ctx.effect(() => ctx.web.registerSearchProvider(provider), "easy-search: search provider");

  const fetchProvider = createFetchProvider({ getConfig: current, logger });
  ctx.effect(() => ctx.web.registerFetchProvider(fetchProvider), "easy-search: fetch provider");

  // Trust data for the control-panel bridge.
  const trust = { hosts: new Set(), publicHost: "" };
  ctx.inject(["webStartup"], (sctx) => {
    sctx.effect(() => {
      try {
        const startup = sctx.get("webStartup");
        rememberTrustedHosts(startup?.trustedHosts, trust);
        if (typeof startup?.publicUrl === "string" && startup.publicUrl) {
          try {
            trust.publicHost = new URL(startup.publicUrl).host;
          } catch {}
        }
      } catch {}
    }, "easy-search: bridge trust (webStartup)");
  });
  ctx.inject(["connection"], (sctx) => {
    sctx.effect(() => {
      try {
        rememberTrustedHosts(sctx.get("connection")?.trustedHosts, trust);
      } catch {}
    }, "easy-search: bridge trust (connection)");
  });
  ctx.inject(["webApp"], (sctx) => {
    sctx.effect(() => {
      if (trust.publicHost) return;
      const host = advertisedHostOf(sctx.get("webApp"));
      if (host) trust.publicHost = host;
    }, "easy-search: bridge trust (webApp)");
  });

  // Mark the plugin as owning a custom control panel (no auto-generated schema form).
  ctx.inject(["settings"], (sctx) => {
    sctx.effect(() => sctx.settings.configure({ auto: false }, ctx.fiber), "easy-search: custom settings page");
    try {
      searchService.syncCachePolicy(current());
    } catch (error) {
      logger.warn?.(`easy-search: cache policy sync failed (${error?.message ?? error})`);
    }
    sctx.on("settings/document-updated", (changed) => {
      if (String(changed) !== SETTINGS_NS) return;
      try {
        searchService.syncCachePolicy(current());
      } catch (error) {
        logger.warn?.(`easy-search: cache policy sync failed (${error?.message ?? error})`);
      }
    });
  });

  // Auto-integrate with DSH's native web tools only when selections are unset,
  // factory defaults, or legacy ids retained for configuration migration.
  ctx.inject(["settings"], (sctx) => {
    let ops = [];
    try {
      ops = planAutoIntegration(ctx.web, current());
    } catch (error) {
      logger.warn?.(`easy-search: could not inspect web provider selection (${error?.message ?? error})`);
    }
    if (ops.length === 0) return;
    outsideHmrTransaction(ctx, () => {
      Promise.resolve(sctx.settings.mutate("web", ops)).then(() => {
        logger.info?.(`easy-search: integrated web providers (${ops.map((op) => `${op.path[0]}=${op.value}`).join(", ")})`);
      }).catch((error) => {
        logger.warn?.(`easy-search: could not integrate web providers (${error?.message ?? error})`);
      });
    });
  });

  // Toolset: long-tail tools go through the toolbox so `toolbox: true` can hide
  // them behind one extra_search entry.
  const toolbox = createToolbox({ isOn: () => current().toolbox === true });
  const registerHidden = (sctx, definition) => toolbox.register(sctx, definition);

  registerCoreTools(ctx, {
    getConfig: current,
    ns: SETTINGS_NS,
    searchService,
    wrap: wrapUntrustedBlock,
    registerAdvanced: (sctx, definition) => sctx.tools.register(definition),
    registerTool: registerHidden,
    logger,
  });

  const multiSearchForTools = (args) => searchService.multiSearch({
    query: args.query,
    maxResults: args.maxResults,
    engines: args.engines,
    timeRange: args.timeRange,
    signal: args.signal,
    cfg: current(),
  });
  const fetchPageForTools = async (url, signal) => {
    const result = await ctx.web.fetch({ url }, signal);
    return result;
  };

  registerResearchTools(ctx, {
    getConfig: current,
    ns: SETTINGS_NS,
    isToolDisabled: (id) => !toolEnabled(id),
    registerTool: registerHidden,
    multiSearch: multiSearchForTools,
    fetchPage: fetchPageForTools,
    wrapUntrustedBlock,
    logger,
  });

  registerDomainSearchTool(ctx, {
    wrapUntrustedBlock,
    getConfig: current,
    ns: SETTINGS_NS,
    isToolDisabled: (id) => !toolEnabled(id),
    registerTool: registerHidden,
  });

  registerScholarFulltextTool(ctx, {
    wrapUntrustedBlock,
    getConfig: current,
    ns: SETTINGS_NS,
    isToolDisabled: (id) => !toolEnabled(id),
    registerTool: registerHidden,
    fetchText: async (url, signal) => {
      const result = await ctx.web.fetch({ url }, signal);
      return {
        text: result?.body?.content ?? "",
        url: result?.url ?? url,
        statusCode: result?.statusCode ?? 0,
      };
    },
  });

  registerScholarCitationsTool(ctx, {
    wrapUntrustedBlock,
    getConfig: current,
    ns: SETTINGS_NS,
    isToolDisabled: (id) => !toolEnabled(id),
    registerTool: registerHidden,
  });

  // One-tool toolbox (`extra_search`) when toolbox mode is on.
  ctx.inject(["tools"], (sctx) => {
    localizedEffect(sctx, {
      label: "easy-search: extra_search",
      ns: SETTINGS_NS,
      getLang: () => promptLanguageOf(current()),
      getEnabled: () => current().toolbox === true && toolboxModes(normalizeDisabledTools(current().disabledTools)).length > 0,
      getKey: () => JSON.stringify(normalizeDisabledTools(current().disabledTools)),
      register: () => sctx.tools.register(defineExtraSearch({
        modes: toolboxModes(normalizeDisabledTools(current().disabledTools)),
        lookup: toolbox.get,
      })),
      logger,
    });
  });

  // Concise system-prompt section; refreshed whenever settings change.
  ctx.inject(["systemPrompt"], (sctx) => {
    let dispose = null;
    let lastText = null;
    const refresh = () => {
      const text = composeInjectedPrompt(current());
      if (text === lastText) return;
      const previous = dispose;
      dispose = null;
      try {
        if (typeof previous === "function") previous();
      } catch {}
      lastText = text;
      dispose = sctx.systemPrompt.section({ name: "easy-search:engines", order: 500, text });
    };
    sctx.effect(() => {
      refresh();
      return () => {
        try {
          if (typeof dispose === "function") dispose();
        } catch {}
        dispose = null;
        lastText = null;
      };
    }, "easy-search: prompt section");
    sctx.on("settings/document-updated", (changed) => {
      if (String(changed) !== SETTINGS_NS) return;
      try {
        refresh();
      } catch (error) {
        logger.warn?.(`easy-search: prompt refresh failed (${error?.message ?? error})`);
      }
    });
  });

  // Authenticated control-panel bridge.
  ctx.inject(["webServer", "settings"], (sctx) => {
    let connectionContext = sctx;
    if (typeof sctx.inject === "function") {
      sctx.inject(["connection.authentication"], (actx) => {
        connectionContext = actx;
        actx.effect(() => () => {
          if (connectionContext === actx) connectionContext = sctx;
        }, "easy-search: bridge auth context");
      });
    }
    const routes = createBridgeRoutes({
      settings: sctx.settings,
      configEditor: sctx.get("configEditor") ?? ctx.get("configEditor"),
      getEntry: () => ctx.fiber?.entry ?? (ctx.get("configEditor")?.entries?.().find((row) => row.options?.id === SETTINGS_NS)),
      getConfig: current,
      web: ctx.web,
      searchService,
      providers: () => ctx.web.listProviders(),
      getConnection: () => {
        try {
          return connectionContext.get("connection");
        } catch {
          return undefined;
        }
      },
      trust,
      version: PACKAGE_VERSION,
      logger,
    });
    for (const route of routes) {
      sctx.effect(() => sctx.get("webServer").register(route), `easy-search: bridge ${route.path}`);
    }
  });
}

export default { name, inject, Config, apply };
