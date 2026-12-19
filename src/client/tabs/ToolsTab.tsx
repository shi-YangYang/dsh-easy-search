import { createElement as h } from "react";
import { Boxes, Link2, PlugZap, Unplug } from "lucide-react";
import { Button } from "../beui/components/motion/button/base.js";
import { Badge, Card, Toggle } from "../components.js";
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

function integrationLabel(kind: "search" | "fetch", t: any, value: string): string {
  if (value === "integrated") return t.integration.integrated;
  if (value === "native") return t.integration.native;
  if (value === "native-auto") return t.integration.nativeAuto;
  return t.integration.external;
}

export function ToolsTab({
  lang, t, state, draft, patchDraft, providerBusy, onProvider,
}: Props) {
  const disabled = new Set(draft.disabledTools);
  const toggleTool = (id: string) => {
    const next = disabled.has(id)
      ? draft.disabledTools.filter((item) => item !== id)
      : [...draft.disabledTools, id];
    patchDraft({ disabledTools: next });
  };

  const rows = [
    {
      kind: "search" as const,
      label: t.integration.search,
      state: state.integration.searchState,
      provider: state.integration.searchProvider,
      integrated: state.integration.searchIntegrated,
    },
    {
      kind: "fetch" as const,
      label: t.integration.fetch,
      state: state.integration.fetchState,
      provider: state.integration.fetchProvider,
      integrated: state.integration.fetchIntegrated,
    },
  ];

  return (
    <div className="es-tab-body">
      <Card title={t.integration.title} desc={t.integration.desc}>
        <div className="es-integration-list">
          {rows.map((row) => {
            const integrated = row.integrated;
            return (
              <div key={row.kind} className="es-integration-row">
                <span className={`es-integration-icon${integrated ? " is-on" : ""}`} aria-hidden="true">
                  {integrated ? <PlugZap size={17} /> : <Unplug size={17} />}
                </span>
                <div className="es-integration-main">
                  <div className="es-integration-name-row">
                    <span className="es-integration-name">{row.label}</span>
                    <Badge tone={integrated ? "success" : row.state === "native" || row.state === "native-auto" ? "neutral" : "warn"}>
                      {integrationLabel(row.kind, t, row.state)}
                    </Badge>
                  </div>
                  <span className="es-integration-current">
                    {t.integration.current(row.provider || "—")}
                  </span>
                </div>
                <Button
                  variant={integrated ? "outline" : "primary"}
                  size="sm"
                  disabled={providerBusy}
                  onClick={() => onProvider(row.kind, integrated ? "native" : "easy-search")}
                >
                  <Link2 size={13} aria-hidden="true" />
                  {integrated ? t.integration.restore : t.integration.connect}
                </Button>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title={t.tools.title} desc={t.tools.desc}>
        <div className="es-tool-grid">
          {state.tools.map(({ id }) => {
            const meta = t.toolCopy[id] ?? { name: id, desc: "" };
            const on = !disabled.has(id);
            return (
              <article key={id} className={`es-tool${on ? " is-on" : ""}`}>
                <div className="es-tool-main">
                  <div className="es-tool-head">
                    <span className="es-tool-name">{meta.name}</span>
                    <code className="es-tool-id">{id}</code>
                  </div>
                  <p className="es-tool-desc">{meta.desc}</p>
                </div>
                <Toggle
                  checked={on}
                  onChange={() => toggleTool(id)}
                  label={`${on ? "Disable" : "Enable"} ${id}`}
                  size="sm"
                />
              </article>
            );
          })}
        </div>
      </Card>

      <Card tone="soft">
        <div className="es-option-row">
          <span className="es-option-icon" aria-hidden="true"><Boxes size={18} /></span>
          <div className="es-option-main">
            <div className="es-option-title-row">
              <span className="es-option-title">{t.tools.toolboxTitle}</span>
              <Badge tone={draft.toolbox ? "brand" : "neutral"}>{t.tools.toolboxBadge}</Badge>
            </div>
            <p className="es-option-desc">{t.tools.toolboxDesc}</p>
            <p className={`es-option-state${draft.toolbox ? " is-on" : ""}`}>
              {draft.toolbox ? t.tools.toolboxActive : t.tools.toolboxInactive}
            </p>
          </div>
          <Toggle
            checked={draft.toolbox}
            onChange={(next) => patchDraft({ toolbox: next })}
            label={t.tools.toolboxTitle}
          />
        </div>
      </Card>
    </div>
  );
}
