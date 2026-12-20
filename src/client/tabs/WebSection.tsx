import { createElement as h, Fragment } from "react";
import { Database, FileText, Loader2, Monitor, ShieldCheck, Trash2 } from "lucide-react";
import { Button, Switch } from "../components.js";
import type { EasyState, Settings } from "../bridge.js";

interface Props {
  t: any;
  state: EasyState;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
  clearing: boolean;
  onClearCache: () => void;
}

function SwitchRow({
  icon, title, checked, onChange, disabled = false, children,
}: {
  icon: any;
  title: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  children?: any;
}) {
  return (
    <div className="es-setting-row">
      <span className="es-setting-icon" aria-hidden="true">{icon}</span>
      <div className="es-setting-copy">
        <span className="es-setting-title">{title}</span>
        {children}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} label={title} disabled={disabled} />
    </div>
  );
}

export function WebSection({ t, state, draft, patchDraft, clearing, onClearCache }: Props) {
  const w = t.web;
  const disabled = !state.writable;
  return (
    <div className="es-stack">
      <div className="es-panel es-divided">
        <SwitchRow
          icon={<Monitor size={18} />}
          title={w.browserFetch}
          checked={draft.browserFetch}
          onChange={(next) => patchDraft({ browserFetch: next })}
          disabled={disabled}
        />
        <SwitchRow
          icon={<ShieldCheck size={18} />}
          title={w.parallelFetch}
          checked={draft.parallelFetch === "keyless"}
          onChange={(next) => patchDraft({ parallelFetch: next ? "keyless" : "off" })}
          disabled={disabled}
        />
        <SwitchRow
          icon={<FileText size={18} />}
          title={w.extract}
          checked={draft.extract === "simple"}
          onChange={(next) => patchDraft({ extract: next ? "simple" : "off" })}
          disabled={disabled}
        />
        <div className="es-setting-row">
          <span className="es-setting-icon" aria-hidden="true"><Database size={18} /></span>
          <div className="es-setting-copy">
            <span className="es-setting-title">{w.cacheEnable}</span>
            <div className="es-cache-line">
              <span>{w.cacheSize(state.cacheSize)}</span>
              <Button
                variant="outline"
                size="md"
                disabled={clearing || state.cacheSize === 0}
                onClick={onClearCache}
              >
                {clearing ? <Loader2 size={16} className="es-spin" aria-hidden="true" /> : <Trash2 size={16} aria-hidden="true" />}
                {w.clearCache}
              </Button>
            </div>
          </div>
          <Switch
            checked={draft.cache}
            onCheckedChange={(next) => patchDraft({ cache: next })}
            label={w.cacheEnable}
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
}
