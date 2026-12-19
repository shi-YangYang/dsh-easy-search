import { createElement as h, Fragment, useState } from "react";
import {
  ArrowDownUp, ChevronDown, ChevronUp, Clock3, Globe2, Layers, Loader2, Search, Sparkles,
} from "lucide-react";
import { Button } from "../beui/components/motion/button/base.js";
import { Badge, Card, SettingSelect, Toggle } from "../components.js";
import { GROUP_LABELS, type UiLang } from "../copy.js";
import type { EasyState, EngineMeta, Settings, TestResult } from "../bridge.js";

const GROUP_ORDER = ["general", "ai", "cn", "local"];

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

export function SearchTab({
  lang, t, state, draft, patchDraft, tests, testing, testSummary, onTest,
}: Props) {
  const [showOrder, setShowOrder] = useState(false);
  const enabled = new Set(draft.enabledEngines);
  const defaults = new Set(state.defaults.enabledEngines);
  const enabledCount = draft.enabledEngines.length;
  const enginesById = new Map(state.engines.map((engine) => [engine.id, engine]));

  const toggleEngine = (id: string) => {
    const next = enabled.has(id) ? draft.enabledEngines.filter((item) => item !== id) : [...draft.enabledEngines, id];
    const patch: Partial<Settings> = { enabledEngines: next };
    if (enabled.has(id) && draft.provider === id) patch.provider = "auto";
    patchDraft(patch);
  };

  const moveOrder = (id: string, direction: -1 | 1) => {
    const order = [...draft.fallbackOrder];
    const index = order.indexOf(id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    patchDraft({ fallbackOrder: order });
  };

  const singleOptions = draft.enabledEngines.map((id) => {
    const engine = enginesById.get(id);
    return { value: id, label: engine ? engineLabel(engine, lang) : id };
  });
  const singleValue = draft.provider !== "auto" && draft.provider !== "multi" && enabled.has(draft.provider)
    ? draft.provider
    : (draft.enabledEngines[0] ?? "");

  const modes = [
    { id: "auto", title: t.search.auto, desc: t.search.autoDesc, icon: Sparkles },
    { id: "multi", title: t.search.multi, desc: t.search.multiDesc, icon: Layers },
    { id: "single", title: t.search.single, desc: t.search.singleDesc, icon: Search },
  ];
  const modeActive = draft.provider === "auto" ? "auto" : draft.provider === "multi" ? "multi" : "single";

  const renderEngine = (engine: EngineMeta) => {
    const on = enabled.has(engine.id);
    const result = tests[engine.id];
    const pending = result === "pending";
    const setupMissing = needsSetup(engine, draft);
    const setupHint = engine.setup === "cli" ? t.search.cliHint : setupMissing ? t.search.instanceHint : "";
    return (
      <article key={engine.id} className={`es-engine${on ? " is-on" : ""}`}>
        <div className="es-engine-main">
          <div className="es-engine-head">
            <span className="es-engine-name">{engineLabel(engine, lang)}</span>
            <code className="es-engine-id">{engine.id}</code>
          </div>
          <p className="es-engine-desc">{engineDesc(engine, lang)}</p>
          <div className="es-engine-tags">
            {defaults.has(engine.id) ? <Badge tone="brand">{t.search.defaultBadge}</Badge> : null}
            {engine.time ? <Badge><Clock3 size={11} aria-hidden="true" />{t.search.timeBadge}</Badge> : null}
            {engine.setup === "instance" ? <Badge tone="warn">{t.search.instanceBadge}</Badge> : null}
            {engine.setup === "cli" ? <Badge tone="warn">{t.search.cliBadge}</Badge> : null}
            {engine.cooling ? <Badge tone="warn">{t.search.cooling(Math.ceil((engine.remainingMs ?? 0) / 1000))}</Badge> : null}
          </div>
          {setupHint ? <p className="es-engine-hint">{setupHint}</p> : null}
          {result && result !== "pending" ? (
            <p className={`es-test-result ${result.ok ? "is-ok" : "is-fail"}`} role="status">
              {result.ok
                ? t.search.testOk(result.count ?? 0, result.ms ?? 0)
                : `${t.search.testFail}${result.error ? ` · ${result.error}` : ""}`}
            </p>
          ) : null}
        </div>
        <div className="es-engine-side">
          <Toggle
            checked={on}
            onChange={() => toggleEngine(engine.id)}
            label={`${on ? "Disable" : "Enable"} ${engine.id}`}
            size="sm"
          />
          <Button
            variant="ghost"
            size="sm"
            className="es-test-btn"
            disabled={testing}
            aria-label={`${t.search.test} ${engine.id}`}
            onClick={() => onTest([engine.id])}
          >
            {pending ? <Loader2 size={13} className="es-spin" aria-hidden="true" /> : null}
            {pending ? t.search.testing : t.search.test}
          </Button>
        </div>
      </article>
    );
  };

  return (
    <div className="es-tab-body">
      <Card title={t.search.modeTitle} desc={t.search.modeDesc}>
        <div className="es-mode-grid" role="radiogroup" aria-label={t.search.modeTitle}>
          {modes.map(({ id, title, desc, icon: Icon }) => {
            const active = modeActive === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`es-mode-option${active ? " is-active" : ""}`}
                onClick={() => patchDraft(id === "single"
                  ? { provider: singleValue || "auto" }
                  : { provider: id })}
              >
                <span className="es-mode-icon" aria-hidden="true"><Icon size={17} /></span>
                <span className="es-mode-copy">
                  <span className="es-mode-title">{title}</span>
                  <span className="es-mode-desc">{desc}</span>
                </span>
                <span className="es-radio-dot" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        {modeActive === "single" ? (
          <div className="es-inline-field">
            <span className="es-field-label">{t.search.singleLabel}</span>
            <SettingSelect
              value={singleValue}
              onChange={(value) => patchDraft({ provider: value })}
              options={singleOptions}
              ariaLabel={t.search.singleLabel}
              disabled={singleOptions.length === 0}
            />
          </div>
        ) : null}
      </Card>

      <Card
        title={t.search.engineTitle}
        desc={t.search.engineDesc}
        actions={(
          <>
            {testSummary ? <Badge tone="success">{testSummary}</Badge> : null}
            <Button
              variant="secondary"
              size="sm"
              disabled={testing || enabledCount === 0}
              onClick={() => onTest(draft.enabledEngines)}
            >
              {testing ? <Loader2 size={13} className="es-spin" aria-hidden="true" /> : <Globe2 size={13} aria-hidden="true" />}
              {testing ? t.search.testAllBusy : t.search.testAll}
            </Button>
          </>
        )}
      >
        {enabledCount === 0 ? <p className="es-inline-warning" role="alert">{t.noEnabled}</p> : null}
        <div className="es-engine-groups">
          {GROUP_ORDER.map((group) => {
            const engines = state.engines.filter((engine) => engine.group === group);
            if (engines.length === 0) return null;
            const labels = GROUP_LABELS[group] ?? { zh: group, en: group };
            return (
              <div key={group} className="es-engine-group">
                <div className="es-group-label">
                  <span>{labels[lang]}</span>
                  <span className="es-group-count">{engines.filter((engine) => enabled.has(engine.id)).length}/{engines.length}</span>
                </div>
                <div className="es-engine-grid">{engines.map(renderEngine)}</div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card
        title={t.search.fallbackTitle}
        desc={t.search.fallbackDesc}
        actions={(
          <Button
            variant="outline"
            size="sm"
            aria-expanded={showOrder}
            onClick={() => setShowOrder((value) => !value)}
          >
            <ArrowDownUp size={13} aria-hidden="true" />
            {t.search.fallbackToggle(draft.fallbackOrder.length)}
            {showOrder ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
          </Button>
        )}
      >
        {showOrder ? (
          <ol className="es-order-list">
            {draft.fallbackOrder.map((id, index) => {
              const engine = enginesById.get(id);
              const on = enabled.has(id);
              return (
                <li key={id} className={`es-order-row${on ? "" : " is-off"}`}>
                  <span className="es-order-index">{index + 1}</span>
                  <span className={`es-order-dot${on ? " is-on" : ""}`} aria-hidden="true" />
                  <span className="es-order-name">{engine ? engineLabel(engine, lang) : id}</span>
                  <code className="es-order-id">{id}</code>
                  {!on ? <span className="es-order-disabled">{t.search.disabled}</span> : null}
                  <span className="es-order-actions">
                    <button
                      type="button"
                      className="es-icon-btn"
                      aria-label={`${t.search.moveUp} ${id}`}
                      title={t.search.moveUp}
                      disabled={index === 0}
                      onClick={() => moveOrder(id, -1)}
                    >
                      <ChevronUp size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="es-icon-btn"
                      aria-label={`${t.search.moveDown} ${id}`}
                      title={t.search.moveDown}
                      disabled={index === draft.fallbackOrder.length - 1}
                      onClick={() => moveOrder(id, 1)}
                    >
                      <ChevronDown size={15} aria-hidden="true" />
                    </button>
                  </span>
                </li>
              );
            })}
          </ol>
        ) : null}
      </Card>
    </div>
  );
}
