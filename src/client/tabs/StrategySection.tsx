import { createElement as h, Fragment } from "react";
import { ChevronDown, ChevronUp, Layers, Search, Sparkles } from "lucide-react";
import { Button, RadioCards, Section, SettingSelect } from "../components.js";
import type { EngineMeta, Settings } from "../bridge.js";
import type { UiLang } from "../copy.js";

interface Props {
  lang: UiLang;
  t: any;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
  engines: EngineMeta[];
}

function engineName(engine: EngineMeta | undefined, lang: UiLang, fallback: string): string {
  if (!engine) return fallback;
  return lang === "zh" ? engine.labelZh || engine.label : engine.label;
}

export function StrategySection({ lang, t, draft, patchDraft, engines }: Props) {
  const s = t.strategy;
  const enginesById = new Map(engines.map((engine) => [engine.id, engine]));
  const enabled = new Set(draft.enabledEngines);
  const singleOptions = draft.enabledEngines.map((id) => ({
    value: id,
    label: engineName(enginesById.get(id), lang, id),
  }));
  const singleValue = draft.provider !== "auto" && draft.provider !== "multi" && enabled.has(draft.provider)
    ? draft.provider
    : (draft.enabledEngines[0] ?? "");
  const modeValue = draft.provider === "auto" ? "auto" : draft.provider === "multi" ? "multi" : "single";

  const moveOrder = (id: string, direction: -1 | 1) => {
    const order = [...draft.fallbackOrder];
    const index = order.indexOf(id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    patchDraft({ fallbackOrder: order });
  };

  return (
    <div className="es-stack">
      <p className="es-section-lead">{s.desc}</p>
      <RadioCards
        ariaLabel={s.modeLabel ?? t.sections.strategy}
        value={modeValue}
        onValueChange={(next) => patchDraft({
          provider: next === "single" ? (singleValue || "auto") : next,
        })}
        options={[
          { value: "auto", title: s.auto, desc: s.autoDesc, icon: <Sparkles size={20} /> },
          { value: "multi", title: s.multi, desc: s.multiDesc, icon: <Layers size={20} /> },
          { value: "single", title: s.single, desc: s.singleDesc, icon: <Search size={20} /> },
        ]}
      />
      {modeValue === "single" ? (
        <div className="es-inline-setting">
          <span className="es-inline-label">{s.singleLabel}</span>
          <SettingSelect
            value={singleValue}
            onChange={(value) => patchDraft({ provider: value })}
            options={singleOptions}
            ariaLabel={s.singleLabel}
            disabled={singleOptions.length === 0}
          />
        </div>
      ) : null}

      <Section title={s.fallbackTitle} summary={s.fallbackCount(draft.fallbackOrder.length)}>
        <p className="es-section-lead">{s.fallbackDesc}</p>
        <p className="es-hint es-hint--block">{s.fallbackHint}</p>
        <ol className="es-order-list">
          {draft.fallbackOrder.map((id, index) => {
            const on = enabled.has(id);
            return (
              <li key={id} className={`es-order-row${on ? "" : " is-off"}`}>
                <span className="es-order-index">{index + 1}</span>
                <span className="es-order-name">{engineName(enginesById.get(id), lang, id)}</span>
                {!on ? <span className="es-order-disabled">{s.disabled}</span> : null}
                <span className="es-order-actions">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`${s.moveUp} ${engineName(enginesById.get(id), lang, id)}`}
                    disabled={index === 0}
                    onClick={() => moveOrder(id, -1)}
                  >
                    <ChevronUp size={18} aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`${s.moveDown} ${engineName(enginesById.get(id), lang, id)}`}
                    disabled={index === draft.fallbackOrder.length - 1}
                    onClick={() => moveOrder(id, 1)}
                  >
                    <ChevronDown size={18} aria-hidden="true" />
                  </Button>
                </span>
              </li>
            );
          })}
        </ol>
      </Section>
    </div>
  );
}
