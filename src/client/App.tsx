import {
  createElement as h, Fragment, useCallback, useEffect, useMemo, useState,
} from "react";
import {
  Loader2, RefreshCw, Save, SlidersHorizontal, Sparkles, Undo2,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./beui/components/motion/tabs.js";
import { Button, Message, type MessageKind } from "./components.js";
import { HomeTab } from "./tabs/HomeTab.js";
import { AdvancedTab } from "./tabs/AdvancedTab.js";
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

function BrandMark({ size = 42 }: { size?: number }) {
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

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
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
  const [quickTesting, setQuickTesting] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const [tab, setTab] = useState("home");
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
      setLoadError(errorText(error));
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
    if (!message || message.kind === "error") return undefined;
    const timer = window.setTimeout(() => setMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    if (!resetArmed) return undefined;
    const timer = window.setTimeout(() => setResetArmed(false), 6000);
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

  function discardDraft() {
    if (!saved) return;
    setDraft(cloneSettings(saved));
    setResetArmed(false);
    say("info", t.discardDone);
  }

  async function saveDraft(): Promise<boolean> {
    if (!state || !draft || !saved || !state.writable) return false;
    const patch = diffSettings(saved, draft);
    if (Object.keys(patch).length === 0) return true;
    if (draft.enabledEngines.length === 0) {
      say("error", t.noEnabled);
      return false;
    }
    setSaving(true);
    try {
      const next = await saveSettings(patch, state.revision);
      adopt(next);
      say("success", t.saveSuccess);
      return true;
    } catch (error) {
      say("error", `${t.saveError}：${errorText(error)}`);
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
      say("error", `${t.resetError}：${errorText(error)}`);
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
      say("error", `${t.providerError}：${errorText(error)}`);
    } finally {
      setProviderBusy(false);
    }
  }

  async function handleConnectAll() {
    if (!state || !draft || !saved || providerBusy) return;
    const payload: { search?: "easy-search"; fetch?: "easy-search" } = {};
    if (!state.integration.searchIntegrated) payload.search = "easy-search";
    if (!state.integration.fetchIntegrated) payload.fetch = "easy-search";
    if (Object.keys(payload).length === 0) return;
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
      const next = await setWebProvider(payload);
      adopt(next);
      say("success", t.connectSuccess);
    } catch (error) {
      say("error", `${t.providerError}：${errorText(error)}`);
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
      say("error", `${t.cacheError}：${errorText(error)}`);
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
      setTestSummary(t.sources.testPassed(result.ok, result.tested));
    } catch (error) {
      setTests((current) => {
        const next = { ...current };
        for (const id of engines) if (next[id] === "pending") delete next[id];
        return next;
      });
      say("error", `${t.testError}：${errorText(error)}`);
    } finally {
      setTesting(false);
    }
  }

  async function handleQuickTest() {
    if (quickTesting || !state || !draft) return;
    const enabled = new Set(draft.enabledEngines);
    const preferred = ["bing", "anysearch", "ddg", "exa", "tavily"].filter((id) => enabled.has(id));
    const picks = (preferred.length > 0 ? preferred : [...draft.enabledEngines]).slice(0, 3);
    if (picks.length === 0) {
      say("error", t.noEnabled);
      return;
    }
    setQuickTesting(true);
    try {
      const result = await runEngineTest({ engines: picks, query: "DeepSeek Harness" });
      say(result.ok > 0 ? "success" : "error", result.ok > 0 ? t.home.testOk : t.home.testFail);
    } catch (error) {
      say("error", `${t.testError}：${errorText(error)}`);
    } finally {
      setQuickTesting(false);
    }
  }

  const styleNode = <style>{CSS + BEUI_CSS}</style>;

  if (loading && !state) {
    return (
      <div className="es-root es-root--center">
        {styleNode}
        <div className="es-state-box" role="status">
          <Loader2 size={26} className="es-spin" aria-hidden="true" />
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
          <Button variant="primary" size="md" onClick={() => void load()}>
            <RefreshCw size={16} aria-hidden="true" />
            {t.retry}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="es-root">
      {styleNode}
      <div className="es-scroll">
        <div className="es-shell">
          <header className="es-header">
            <div className="es-brand">
              <span className="es-brand-mark"><BrandMark /></span>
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
              {dirty ? (
                <Button variant="ghost" size="md" disabled={saving || !state.writable} onClick={discardDraft}>
                  <Undo2 size={16} aria-hidden="true" />
                  {t.discard}
                </Button>
              ) : null}
              {dirty ? (
                <Button variant="primary" size="md" disabled={saving || !state.writable} onClick={() => void saveDraft()}>
                  {saving ? <Loader2 size={16} className="es-spin" aria-hidden="true" /> : <Save size={16} aria-hidden="true" />}
                  {saving ? t.saving : t.save}
                </Button>
              ) : null}
            </div>
          </header>

          {!state.writable ? <p className="es-inline-warning">{t.readOnly}</p> : null}

          {message ? (
            <Message
              kind={message.kind}
              text={message.text}
              onClose={() => setMessage(null)}
              closeLabel={t.close}
            />
          ) : null}

          <Tabs value={tab} onValueChange={setTab} variant="segment" className="es-tabs-root">
            <TabsList className="es-tabs-list" wrapperClassName="es-tabs-list-wrap">
              <TabsTrigger value="home" className="es-tab-trigger" icon={<Sparkles size={16} aria-hidden="true" />}>
                {t.tabs.home}
              </TabsTrigger>
              <TabsTrigger value="advanced" className="es-tab-trigger" icon={<SlidersHorizontal size={16} aria-hidden="true" />}>
                {t.tabs.advanced}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="home" className="es-tab-panel">
              <HomeTab
                t={t}
                state={state}
                draft={draft}
                providerBusy={providerBusy}
                quickTesting={quickTesting}
                onConnect={() => void handleConnectAll()}
                onTest={() => void handleQuickTest()}
                onOpenAdvanced={() => setTab("advanced")}
              />
            </TabsContent>
            <TabsContent value="advanced" className="es-tab-panel">
              <AdvancedTab
                lang={lang}
                t={t}
                state={state}
                draft={draft}
                patchDraft={patchDraft}
                tests={tests}
                testing={testing}
                testSummary={testSummary}
                onTest={(engines) => void handleTest(engines)}
                providerBusy={providerBusy}
                onProvider={(kind, action) => void handleProvider(kind, action)}
                clearing={clearing}
                onClearCache={() => void handleClearCache()}
                saving={saving}
                resetArmed={resetArmed}
                onReset={() => void handleReset()}
                onCancelReset={() => setResetArmed(false)}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
