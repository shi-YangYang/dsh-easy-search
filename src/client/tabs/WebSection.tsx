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
  icon, title, desc, checked, onChange, disabled = false, children,
}: {
  icon: any;
  title: string;
  desc: string;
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
        <p className="es-setting-desc">{desc}</p>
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
      <p className="es-section-lead">{w.desc}</p>
      <div className="es-panel es-divided">
        <SwitchRow
          icon={<Monitor size={20} />}
          title={w.browserFetch}
          desc={w.browserFetchDesc}
          checked={draft.browserFetch}
          onChange={(next) => patchDraft({ browserFetch: next })}
          disabled={disabled}
        />
        <SwitchRow
          icon={<ShieldCheck size={20} />}
          title={w.parallelFetch}
          desc={w.parallelFetchDesc}
          checked={draft.parallelFetch === "keyless"}
          onChange={(next) => patchDraft({ parallelFetch: next ? "keyless" : "off" })}
          disabled={disabled}
        />
        <SwitchRow
          icon={<FileText size={20} />}
          title={w.extract}
          desc={w.extractDesc}
          checked={draft.extract === "simple"}
          onChange={(next) => patchDraft({ extract: next ? "simple" : "off" })}
          disabled={disabled}
        />
        <div className="es-setting-row">
          <span className="es-setting-icon" aria-hidden="true"><Database size={20} /></span>
          <div className="es-setting-copy">
            <span className="es-setting-title">{w.cacheEnable}</span>
            <p className="es-setting-desc">{w.cacheDesc}</p>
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
