/** Same-origin bridge client for the authenticated /api/easy-search/* routes. */

export interface Settings {
  provider: string;
  enabledEngines: string[];
  fallbackOrder: string[];
  zhPool: string[];
  enPool: string[];
  disabledTools: string[];
  toolbox: boolean;
  lang: string;
  uiLang: string;
  promptLanguage: string;
  promptToolsLang: string;
  safeSearch: string;
  bingMarket: string;
  searxngInstances: string[];
  degoogInstances: string[];
  blockedDomains: string[];
  cache: boolean;
  cacheTtl: number;
  multiMaxEngines: number;
  multiMinSources: number;
  multiMaxResults: number;
  searchBudgetMs: number;
  browserFetch: boolean;
  browserPath: string;
  browserProxy: string;
  extract: string;
  allowFakeIpCidrs: string[];
  parallelFetch: string;
  searchProxy: string;
  sidebarEntry: boolean;
  slashCommands: boolean;
  webIntegration: boolean;
}

export interface EngineMeta {
  id: string;
  label: string;
  labelZh: string;
  desc: string;
  descEn?: string;
  group: string;
  time?: boolean;
  setup?: string;
  enabled?: boolean;
  cooling?: boolean;
  remainingMs?: number;
  cooldownReason?: string;
  stats?: { calls?: number; failures?: number; avgMs?: number } | null;
}

export interface IntegrationState {
  searchProvider: string | null;
  fetchProvider: string | null;
  searchIntegrated: boolean;
  fetchIntegrated: boolean;
  searchState: "integrated" | "native-auto" | "native" | "external";
  fetchState: "integrated" | "native" | "external";
  fullyIntegrated: boolean;
}

export interface ProviderInfo {
  id: string;
  title?: string;
  description?: Record<string, string> | string;
}

export interface EasyState {
  version: string;
  ns: string;
  revision: number;
  writable: boolean;
  settings: Settings;
  defaults: Settings;
  engines: EngineMeta[];
  tools: { id: string; enabled: boolean }[];
  integration: IntegrationState;
  providers: { search: ProviderInfo[]; fetch: ProviderInfo[] };
  ownerProviderId: string;
  cacheSize: number;
}

export interface TestResult {
  engine: string;
  ok: boolean;
  count?: number;
  ms?: number;
  sample?: string;
  error?: string;
  class?: string;
}

function bridgeUrl(path: string): URL {
  return new URL(`api/easy-search/${path}`, document.baseURI);
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(bridgeUrl(path), {
    credentials: "same-origin",
    cache: "no-store",
    ...init,
    headers: {
      accept: "application/json",
      ...(init?.body ? { "content-type": "application/json" } : {}),
      ...(init?.headers ?? {}),
    },
  });
  const text = await response.text();
  let data: { ok?: boolean; value?: T; message?: string; code?: string } | null = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new Error(`HTTP ${response.status}: response was not JSON`);
  }
  if (!response.ok || data?.ok === false) {
    throw new Error(data?.message || `HTTP ${response.status}`);
  }
  return data?.value as T;
}

function post<T>(path: string, body: unknown, signal?: AbortSignal): Promise<T> {
  return call<T>(path, { method: "POST", body: JSON.stringify(body), signal });
}

export function fetchState(signal?: AbortSignal): Promise<EasyState> {
  return call<EasyState>("state", { signal });
}

export function saveSettings(patch: Partial<Settings>, expectedRevision?: number): Promise<EasyState> {
  return post<EasyState>("save", { patch, expectedRevision });
}

export function resetSettings(expectedRevision?: number): Promise<EasyState> {
  return post<EasyState>("reset", { expectedRevision });
}

export function setWebProvider(payload: { search?: "easy-search" | "native"; fetch?: "easy-search" | "native" }): Promise<EasyState> {
  return post<EasyState>("web-provider", payload);
}

export function runEngineTest(payload: { engines?: string[]; query?: string; timeRange?: string }): Promise<{ results: TestResult[]; tested: number; ok: number }> {
  return post("test", payload, AbortSignal.timeout(90_000));
}

export function clearCache(): Promise<EasyState> {
  return post<EasyState>("cache/clear", {});
}

/** Minimal patch containing only values that differ from the saved snapshot. */
export function diffSettings(saved: Settings, draft: Settings): Partial<Settings> {
  const patch: Record<string, unknown> = {};
  for (const key of Object.keys(draft) as (keyof Settings)[]) {
    if (JSON.stringify(saved[key]) !== JSON.stringify(draft[key])) patch[key] = draft[key];
  }
  return patch as Partial<Settings>;
}
