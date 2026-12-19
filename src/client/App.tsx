import {
  createElement as h, Fragment, useCallback, useEffect, useMemo, useState,
} from "react";
import {
  CheckCircle2, Loader2, RefreshCw, Save, Search, SlidersHorizontal, Wrench,
} from "lucide-react";
import { Button } from "./beui/components/motion/button/base.js";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./beui/components/motion/tabs.js";
import { Badge, Message, type MessageKind } from "./components.js";
import { SearchTab } from "./tabs/SearchTab.js";
import { ToolsTab } from "./tabs/ToolsTab.js";
import { PrefsTab } from "./tabs/PrefsTab.js";
import {
  clearCache, diffSettings, fetchState, resetSettings, runEngineTest, saveSettings,
  setWebProvider, type EasyState, type Settings, type TestResult,
} from "./bridge.js";
import { copyFor, type UiLang } from "./copy.js";
import { CSS } from "./styles.js";
import { BEUI_CSS } from "./beui-css.js";

export interface EasySearchAppProps {
  localeId?: string;
}

function cloneSettings(settings: Settings): Settings {
  return JSON.parse(JSON.stringify(settings)) as Settings;
}

function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="es-mark-gradient" x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="0.55" stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="32" height="32" rx="10" fill="url(#es-mark-gradient)" />
      <circle cx="16.2" cy="16.2" r="6.8" stroke="white" strokeWidth="2.6" />
      <path d="M21.4 21.4L28.2 28.2" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M16.2 11.8L17.35 14.95L20.5 16.1L17.35 17.25L16.2 20.4L15.05 17.25L11.9 16.1L15.05 14.95L16.2 11.8Z" fill="white" />
    </svg>
  );
}

function resolveLang(localeId: string | undefined, uiLang: string | undefined): UiLang {
  if (uiLang === "zh" || uiLang === "en") return uiLang;
  const locale = String(localeId ?? "").trim().toLowerCase();
  if (locale.startsWith("zh")) return "zh";
  if (locale.startsWith("en")) return "en";
  if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("zh")) return "zh";
  return "en";
}

export function EasySearchApp({ localeId }: EasySearchAppProps) {
  const [state, setState] = useState<EasyState | null>(null);
  const [saved, setSaved] = useState<Settings | null>(null);
  const [draft, setDraft] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState<{ kind: MessageKind; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [providerBusy, setProviderBusy] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [testing, setTesting] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const [tab, setTab] = useState("search");
  const [tests, setTests] = useState<Record<string, TestResult | "pending">>({});
  const [testSummary, setTestSummary] = useState("");

  const lang = resolveLang(localeId, draft?.uiLang ?? state?.settings.uiLang);
  const t: any = copyFor(lang);

  const adopt = useCallback((next: EasyState) => {
    setState(next);
    const snapshot = cloneSettings(next.settings);
    setSaved(snapshot);
    setDraft(cloneSettings(snapshot));
  }, []);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setLoadError("");
    try {
      const next = await fetchState(signal);
      adopt(next);
    } catch (error) {
      if ((error as Error)?.name === "AbortError") return;
      setLoadError((error as Error)?.message || String(error));
    } finally {
      setLoading(false);
    }
  }, [adopt]);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  useEffect(() => {
    if (!message || message.kind !== "success") return undefined;
    const timer = window.setTimeout(() => setMessage(null), 4500);
    return () => window.clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    if (!resetArmed) return undefined;
    const timer = window.setTimeout(() => setResetArmed(false), 5000);
    return () => window.clearTimeout(timer);
  }, [resetArmed]);

  const dirtyPatch = useMemo(
    () => (saved && draft ? diffSettings(saved, draft) : {}),
    [saved, draft],
  );
  const dirty = Object.keys(dirtyPatch).length > 0;

  const patchDraft = useCallback((patch: Partial<Settings>) => {
    if (!state?.writable) return;
    setDraft((current) => (current ? { ...current, ...patch } : current));
    setResetArmed(false);
  }, [state?.writable]);

  const say = (kind: MessageKind, text: string) => setMessage({ kind, text });

  async function saveDraft({ silent = false }: { silent?: boolean } = {}): Promise<boolean> {
    if (!state || !draft || !saved || !state.writable) return false;
    const patch = diffSettings(saved, draft);
    if (Object.keys(patch).length === 0) {
      if (!silent) say("info", t.savedHint);
      return true;
    }
    if (draft.enabledEngines.length === 0) {
      say("error", t.noEnabled);
      return false;
    }
    setSaving(true);
    try {
      const next = await saveSettings(patch, state.revision);
      adopt(next);
      if (!silent) say("success", t.saveSuccess);
      return true;
    } catch (error) {
      say("error", `${t.saveError}: ${(error as Error)?.message || String(error)}`);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    if (!state || !state.writable) return;
    if (!resetArmed) {
      setResetArmed(true);
      return;
    }
    setResetArmed(false);
    setSaving(true);
    try {
      const next = await resetSettings(state.revision);
      adopt(next);
      say("success", t.resetSuccess);
    } catch (error) {
      say("error", `${t.resetError}: ${(error as Error)?.message || String(error)}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleProvider(kind: "search" | "fetch", action: "easy-search" | "native") {
    if (!state || !draft || !saved || providerBusy) return;
    setProviderBusy(true);
    try {
      const patch = diffSettings(saved, draft);
      if (Object.keys(patch).length > 0) {
        if (draft.enabledEngines.length === 0) {
          say("error", t.noEnabled);
          return;
        }
        const savedState = await saveSettings(patch, state.revision);
        adopt(savedState);
      }
      const next = await setWebProvider({ [kind]: action });
      adopt(next);
      say("success", t.providerSuccess);
    } catch (error) {
      say("error", `${t.providerError}: ${(error as Error)?.message || String(error)}`);
    } finally {
      setProviderBusy(false);
    }
  }

  async function handleClearCache() {
    if (clearing) return;
    setClearing(true);
    try {
      const next = await clearCache();
      setState((current) => (current ? { ...current, cacheSize: next.cacheSize, engines: next.engines } : current));
      say("success", t.cacheCleared);
    } catch (error) {
      say("error", `${t.cacheError}: ${(error as Error)?.message || String(error)}`);
    } finally {
      setClearing(false);
    }
  }

  async function handleTest(engines: string[]) {
    if (testing || engines.length === 0) return;
    setTesting(true);
    setTestSummary("");
    setTests((current) => {
      const next = { ...current };
      for (const id of engines) next[id] = "pending";
      return next;
    });
    try {
      const result = await runEngineTest({ engines, query: "DeepSeek Harness" });
      setTests((current) => {
        const next = { ...current };
        for (const id of engines) delete next[id];
        for (const item of result.results) next[item.engine] = item;
        return next;
      });
      setTestSummary(t.search.testPassed(result.ok, result.tested));
    } catch (error) {
      setTests((current) => {
        const next = { ...current };
        for (const id of engines) if (next[id] === "pending") delete next[id];
        return next;
      });
      say("error", `${t.testError}: ${(error as Error)?.message || String(error)}`);
    } finally {
      setTesting(false);
    }
  }

  const styleNode = <style>{CSS + BEUI_CSS}</style>;

  if (loading && !state) {
    return (
      <div className="es-root es-root--center">
        {styleNode}
        <div className="es-state-box" role="status">
          <Loader2 size={22} className="es-spin" aria-hidden="true" />
          <span>{t.loading}</span>
        </div>
      </div>
    );
  }

  if (!state || !draft || !saved) {
    return (
      <div className="es-root es-root--center">
        {styleNode}
        <div className="es-state-box es-state-box--error" role="alert">
          <strong>{t.loadError}</strong>
          {loadError ? <code>{loadError}</code> : null}
          <Button variant="primary" size="sm" onClick={() => void load()}>
            <RefreshCw size={13} aria-hidden="true" />
            {t.retry}
          </Button>
        </div>
      </div>
    );
  }

  const integration = state.integration;
  const searchStatus = integration.searchIntegrated
    ? t.integration.integrated
    : integration.searchState === "native"
      ? t.integration.native
      : integration.searchState === "native-auto"
        ? t.integration.nativeAuto
        : t.integration.external;
  const fetchStatus = integration.fetchIntegrated
    ? t.integration.integrated
    : integration.fetchState === "native"
      ? t.integration.native
      : t.integration.external;

  return (
    <div className="es-root">
      {styleNode}
      <div className="es-scroll">
        <div className="es-shell">
          <header className="es-header">
            <div className="es-brand">
              <span className="es-brand-mark"><BrandMark size={38} /></span>
              <div className="es-brand-copy">
                <div className="es-title-row">
                  <h1 className="es-title">{t.brand}</h1>
                  <span className="es-version">{t.version(state.version)}</span>
                </div>
                <p className="es-tagline">{t.tagline}</p>
              </div>
            </div>
            <div className="es-head-actions">
              {dirty ? <span className="es-unsaved" role="status">{t.unsaved}</span> : null}
              {resetArmed ? (
                <>
                  <Button variant="ghost" size="sm" disabled={saving} onClick={() => setResetArmed(false)}>
                    {t.cancelReset}
                  </Button>
                  <Button variant="secondary" size="sm" disabled={saving} onClick={() => void handleReset()}>
                    {t.confirmReset}
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={saving || !state.writable}
                  onClick={() => void handleReset()}
                >
                  <RefreshCw size={13} aria-hidden="true" />
                  {t.reset}
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                disabled={saving || !dirty || !state.writable}
                onClick={() => void saveDraft()}
              >
                {saving ? <Loader2 size={13} className="es-spin" aria-hidden="true" /> : <Save size={13} aria-hidden="true" />}
                {saving ? t.saving : t.save}
              </Button>
            </div>
          </header>

          <div className="es-meta-row">
            <span className={`es-chip${integration.searchIntegrated ? " is-on" : ""}`}>
              <span className="es-chip-dot" aria-hidden="true" />
              web_search · {searchStatus}
            </span>
            <span className={`es-chip${integration.fetchIntegrated ? " is-on" : ""}`}>
              <span className="es-chip-dot" aria-hidden="true" />
              web_fetch · {fetchStatus}
            </span>
            {!state.writable ? <Badge tone="warn">{t.readOnly}</Badge> : null}
          </div>

          {message ? (
            <Message kind={message.kind} text={message.text} onClose={() => setMessage(null)} />
          ) : null}

          <Tabs value={tab} onValueChange={setTab} variant="segment" className="es-tabs-root">
            <TabsList className="es-tabs-list" wrapperClassName="es-tabs-list-wrap">
              <TabsTrigger value="search" className="es-tab-trigger" icon={<Search size={14} aria-hidden="true" />}>
                {t.tabs.search}
              </TabsTrigger>
              <TabsTrigger value="tools" className="es-tab-trigger" icon={<Wrench size={14} aria-hidden="true" />}>
                {t.tabs.tools}
              </TabsTrigger>
              <TabsTrigger value="prefs" className="es-tab-trigger" icon={<SlidersHorizontal size={14} aria-hidden="true" />}>
                {t.tabs.prefs}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="search" className="es-tab-panel">
              <SearchTab
                lang={lang}
                t={t}
                state={state}
                draft={draft}
                patchDraft={patchDraft}
                tests={tests}
                testing={testing}
                testSummary={testSummary}
                onTest={(engines) => void handleTest(engines)}
              />
            </TabsContent>
            <TabsContent value="tools" className="es-tab-panel">
              <ToolsTab
                lang={lang}
                t={t}
                state={state}
                draft={draft}
                patchDraft={patchDraft}
                providerBusy={providerBusy}
                onProvider={(kind, action) => void handleProvider(kind, action)}
              />
            </TabsContent>
            <TabsContent value="prefs" className="es-tab-panel">
              <PrefsTab
                lang={lang}
                t={t}
                state={state}
                draft={draft}
                patchDraft={patchDraft}
                clearing={clearing}
                onClearCache={() => void handleClearCache()}
              />
            </TabsContent>
          </Tabs>

          <footer className="es-foot">
            <CheckCircle2 size={13} aria-hidden="true" />
            <span>{t.prefs.footerNote}</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
