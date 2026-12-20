import { createElement as h, Fragment } from "react";
import { Clock3, Globe2, Loader2 } from "lucide-react";
import { Badge, Button, Switch } from "../components.js";
import type { EasyState, EngineMeta, Settings, TestResult } from "../bridge.js";
import type { UiLang } from "../copy.js";

const GROUP_ORDER = ["general", "ai", "cn", "local"] as const;
const GROUP_LABELS: Record<string, { zh: string; en: string }> = {
  general: { zh: "通用搜索", en: "General search" },
  ai: { zh: "AI 搜索", en: "AI search" },
  cn: { zh: "中文网页", en: "Chinese pages" },
  local: { zh: "本机工具", en: "Local tools" },
};

interface Props {
  lang: UiLang;
  t: any;
  state: EasyState;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
  tests: Record<string, TestResult | "pending">;
  testing: boolean;
  testSummary: string;
  onTest: (engines: string[]) => void;
}

function engineLabel(engine: EngineMeta, lang: UiLang): string {
  return lang === "zh" ? engine.labelZh || engine.label : engine.label;
}

function engineDesc(engine: EngineMeta, lang: UiLang): string {
  return lang === "zh" ? engine.desc : engine.descEn || engine.desc;
}

function needsSetup(engine: EngineMeta, draft: Settings): boolean {
  if (engine.id === "degoog") return (draft.degoogInstances ?? []).length === 0;
  if (engine.id === "searxng") return (draft.searxngInstances ?? []).length === 0;
  return false;
}

export function SourcesSection({
  lang, t, state, draft, patchDraft, tests, testing, testSummary, onTest,
}: Props) {
  const s = t.sources;
  const enabled = new Set(draft.enabledEngines);
  const defaults = new Set(state.defaults.enabledEngines);
  const enabledCount = draft.enabledEngines.length;

  const toggleEngine = (id: string) => {
    const next = enabled.has(id) ? draft.enabledEngines.filter((item) => item !== id) : [...draft.enabledEngines, id];
    const patch: Partial<Settings> = { enabledEngines: next };
    if (enabled.has(id) && draft.provider === id) patch.provider = "auto";
    patchDraft(patch);
  };

  const renderEngine = (engine: EngineMeta) => {
    const on = enabled.has(engine.id);
    const result = tests[engine.id];
    const pending = result === "pending";
    const setupMissing = needsSetup(engine, draft);
    const setupHint = engine.setup === "cli" ? s.cliHint : setupMissing ? s.instanceHint : "";
    return (
      <article key={engine.id} className={`es-source${on ? " is-on" : ""}`}>
        <div className="es-source-main">
          <div className="es-source-head">
            <span className="es-source-name">{engineLabel(engine, lang)}</span>
            {defaults.has(engine.id) ? <Badge tone="brand">{s.defaultBadge}</Badge> : null}
            {setupMissing ? <Badge tone="warn">{s.unconfiguredBadge}</Badge> : null}
            {engine.cooling ? (
              <Badge tone="warn" icon={<Clock3 size={14} aria-hidden="true" />}>
                {s.cooling(Math.max(1, Math.ceil((engine.remainingMs ?? 0) / 1000)))}
              </Badge>
            ) : null}
          </div>
          <p className="es-source-desc">{engineDesc(engine, lang)}</p>
          {setupHint ? <p className="es-source-hint">{setupHint}</p> : null}
          {result && result !== "pending" ? (
            <p className={`es-test-result ${result.ok ? "is-ok" : "is-fail"}`} role="status">
              {result.ok
                ? s.testOk(result.count ?? 0, result.ms ?? 0)
                : `${s.testFail}${result.error ? ` · ${result.error}` : ""}`}
            </p>
          ) : null}
        </div>
        <div className="es-source-side">
          <Switch
            checked={on}
            onCheckedChange={() => toggleEngine(engine.id)}
            label={on ? s.turnOff(engineLabel(engine, lang)) : s.turnOn(engineLabel(engine, lang))}
          />
          <Button
            variant="ghost"
            size="md"
            disabled={testing}
            aria-label={`${s.test} ${engineLabel(engine, lang)}`}
            onClick={() => onTest([engine.id])}
          >
            {pending ? <Loader2 size={16} className="es-spin" aria-hidden="true" /> : <Globe2 size={16} aria-hidden="true" />}
            {pending ? s.testing : s.test}
          </Button>
        </div>
      </article>
    );
  };

  return (
    <div className="es-stack">
      <p className="es-section-lead">{s.desc}</p>
      <div className="es-section-toolbar">
        <span className="es-toolbar-count">{s.enabledCount(enabledCount, state.engines.length)}</span>
        <div className="es-toolbar-actions">
          {testSummary ? <Badge tone="success">{testSummary}</Badge> : null}
          <Button
            variant="secondary"
            size="md"
            disabled={testing || enabledCount === 0}
            onClick={() => onTest(draft.enabledEngines)}
          >
            {testing ? <Loader2 size={16} className="es-spin" aria-hidden="true" /> : <Globe2 size={16} aria-hidden="true" />}
            {testing ? s.testAllBusy : s.testAll}
          </Button>
        </div>
      </div>
      {enabledCount === 0 ? <p className="es-inline-warning" role="alert">{t.noEnabled}</p> : null}
      <div className="es-source-groups">
        {GROUP_ORDER.map((group) => {
          const engines = state.engines.filter((engine) => engine.group === group);
          if (engines.length === 0) return null;
          const labels = GROUP_LABELS[group];
          return (
            <div key={group} className="es-source-group">
              <div className="es-group-label">{labels[lang]}</div>
              <div className="es-source-grid">{engines.map(renderEngine)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
