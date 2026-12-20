import { createElement as h, Fragment } from "react";
import { Boxes, Link2, PlugZap, Unplug } from "lucide-react";
import { Badge, Button, Switch } from "../components.js";
import type { EasyState, Settings } from "../bridge.js";
import type { UiLang } from "../copy.js";

interface Props {
  lang: UiLang;
  t: any;
  state: EasyState;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
  providerBusy: boolean;
  onProvider: (kind: "search" | "fetch", action: "easy-search" | "native") => void;
}

function stateLabel(t: any, value: string): string {
  if (value === "integrated") return t.integration.integrated;
  if (value === "native") return t.integration.native;
  if (value === "native-auto") return t.integration.nativeAuto;
  return t.integration.external;
}

export function ToolsSection({
  t, state, draft, patchDraft, providerBusy, onProvider,
}: Props) {
  const disabled = new Set(draft.disabledTools);
  const toggleTool = (id: string) => {
    patchDraft({
      disabledTools: disabled.has(id)
        ? draft.disabledTools.filter((item) => item !== id)
        : [...draft.disabledTools, id],
    });
  };
  const enabledTools = state.tools.filter(({ id }) => !disabled.has(id)).length;
  const rows = [
    { kind: "search" as const, label: t.integration.search, value: state.integration.searchState, integrated: state.integration.searchIntegrated },
    { kind: "fetch" as const, label: t.integration.fetch, value: state.integration.fetchState, integrated: state.integration.fetchIntegrated },
  ];

  return (
    <div className="es-stack">
      <section className="es-panel" aria-label={t.integration.note}>
        <p className="es-section-lead">{t.integration.note}</p>
        <div className="es-integration-list">
          {rows.map((row) => (
            <div key={row.kind} className="es-integration-row">
              <span className={`es-integration-icon${row.integrated ? " is-on" : ""}`} aria-hidden="true">
                {row.integrated ? <PlugZap size={20} /> : <Unplug size={20} />}
              </span>
              <div className="es-integration-main">
                <span className="es-integration-name">{row.label}</span>
                <Badge tone={row.integrated ? "success" : row.value === "native" || row.value === "native-auto" ? "neutral" : "warn"}>
                  {stateLabel(t, row.value)}
                </Badge>
              </div>
              <Button
                variant="outline"
                size="md"
                disabled={providerBusy}
                onClick={() => onProvider(row.kind, row.integrated ? "native" : "easy-search")}
              >
                <Link2 size={16} aria-hidden="true" />
                {row.integrated ? t.integration.restore : t.integration.connect}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <div className="es-subsection">
        <div className="es-subsection-head">
          <div>
            <h3 className="es-subsection-title">{t.tools.capabilitiesTitle}</h3>
            <p className="es-section-lead">{t.tools.desc}</p>
          </div>
          <span className="es-toolbar-count">{t.tools.enabledCount(enabledTools, state.tools.length)}</span>
        </div>
        <div className="es-tool-grid">
          {state.tools.map(({ id }) => {
            const meta = t.toolCopy[id] ?? { name: id, desc: "" };
            const on = !disabled.has(id);
            return (
              <article key={id} className={`es-tool${on ? " is-on" : ""}`}>
                <div className="es-tool-main">
                  <span className="es-tool-name">{meta.name}</span>
                  <p className="es-tool-desc">{meta.desc}</p>
                </div>
                <Switch
                  checked={on}
                  onCheckedChange={() => toggleTool(id)}
                  label={on ? t.tools.turnOff(meta.name) : t.tools.turnOn(meta.name)}
                />
              </article>
            );
          })}
        </div>
      </div>

      <section className="es-setting-row es-panel">
        <span className="es-setting-icon" aria-hidden="true"><Boxes size={20} /></span>
        <div className="es-setting-copy">
          <span className="es-setting-title">{t.tools.toolboxTitle}</span>
          <p className="es-setting-desc">{t.tools.toolboxDesc}</p>
          <p className={`es-setting-state${draft.toolbox ? " is-on" : ""}`}>
            {draft.toolbox ? t.tools.toolboxActive : t.tools.toolboxInactive}
          </p>
        </div>
        <Switch
          checked={draft.toolbox}
          onCheckedChange={(next) => patchDraft({ toolbox: next })}
          label={t.tools.toolboxTitle}
        />
      </section>
    </div>
  );
}
