/** Easy Search panel styles: DSH theme tokens only, light/dark safe. */
export const CSS = `
.es-root {
  --es-bg: var(--dsw-alias-bg-base, #f5f6f8);
  --es-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --es-surface-2: var(--dsw-alias-bg-layer-2, #f2f4f7);
  --es-overlay: var(--dsw-alias-bg-overlay, #ffffff);
  --es-border: var(--dsw-alias-border-l1, rgba(15, 23, 42, 0.10));
  --es-border-strong: var(--dsw-alias-border-l2, rgba(15, 23, 42, 0.18));
  --es-ink: var(--dsw-alias-label-primary, #172033);
  --es-ink-2: var(--dsw-alias-label-secondary, #667085);
  --es-brand: var(--dsw-alias-brand-primary, #2563eb);
  --es-brand-soft: color-mix(in srgb, var(--es-brand) 11%, transparent);
  --es-success: var(--dsw-alias-state-success-primary, #15803d);
  --es-warn: var(--dsw-alias-state-warn-primary, #b45309);
  --es-error: var(--dsw-alias-state-error-primary, #dc2626);
  --es-idle: var(--dsw-alias-state-idle-primary, #94a3b8);
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  color: var(--es-ink);
  background: var(--es-bg);
  font-size: 13px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.es-root *,
.es-root *::before,
.es-root *::after { box-sizing: border-box; }
.es-root button,
.es-root input,
.es-root textarea { font: inherit; }
.es-scroll { flex: 1; min-height: 0; overflow: auto; }
.es-shell {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: calc(26px + var(--dsh-frame-top-clearance, 0px)) clamp(16px, 3vw, 34px) 42px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}
.es-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; padding: 2px; }
.es-brand { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1 1 330px; }
.es-brand-mark {
  width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 14px; background: var(--es-surface); border: 1px solid var(--es-border);
  box-shadow: 0 8px 22px color-mix(in srgb, var(--es-brand) 15%, transparent); flex-shrink: 0;
}
.es-brand-copy { min-width: 0; }
.es-title-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.es-title { margin: 0; font-size: 21px; line-height: 1.2; font-weight: 680; letter-spacing: -0.02em; }
.es-version {
  font-size: 10.5px; font-weight: 650; padding: 2px 7px; border-radius: 999px;
  background: var(--es-surface-2); border: 1px solid var(--es-border); color: var(--es-ink-2); line-height: 1.35;
}
.es-tagline { margin: 4px 0 0; font-size: 12.5px; color: var(--es-ink-2); line-height: 1.5; }
.es-head-actions { display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex-wrap: wrap; margin-left: auto; }
.es-unsaved { font-size: 11.5px; color: var(--es-warn); padding: 0 4px; white-space: nowrap; }
.es-meta-row { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-top: -4px; }
.es-chip {
  display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px;
  border: 1px solid var(--es-border); background: var(--es-surface); color: var(--es-ink-2);
  font-size: 11.3px; line-height: 1.4; white-space: nowrap;
}
.es-chip.is-on {
  color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 27%, var(--es-border));
  background: color-mix(in srgb, var(--es-success) 7%, var(--es-surface));
}
.es-chip-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--es-idle); flex-shrink: 0; }
.es-chip.is-on .es-chip-dot { background: var(--es-success); box-shadow: 0 0 0 3px color-mix(in srgb, var(--es-success) 14%, transparent); }
.es-message {
  display: flex; align-items: flex-start; gap: 8px; padding: 9px 11px; border-radius: 10px;
  border: 1px solid var(--es-border); background: var(--es-surface); font-size: 12.4px; line-height: 1.55;
}
.es-message--success { color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 24%, var(--es-border)); background: color-mix(in srgb, var(--es-success) 7%, var(--es-surface)); }
.es-message--error { color: var(--es-error); border-color: color-mix(in srgb, var(--es-error) 26%, var(--es-border)); background: color-mix(in srgb, var(--es-error) 7%, var(--es-surface)); }
.es-message--info { color: var(--es-ink-2); }
.es-message-icon { display: inline-flex; flex-shrink: 0; margin-top: 1px; }
.es-message-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.es-message-close { border: 0; background: transparent; color: inherit; opacity: 0.65; cursor: pointer; padding: 2px; display: inline-flex; border-radius: 5px; }
.es-message-close:hover { opacity: 1; }
.es-tabs-root { width: 100%; min-width: 0; }
.es-tabs-list-wrap { width: fit-content; max-width: 100%; }
.es-root .es-tabs-list {
  background: var(--es-surface-2); border: 1px solid var(--es-border); border-radius: 12px; padding: 3px; gap: 2px;
}
.es-root .es-tab-trigger {
  height: 32px; padding: 0 15px; border-radius: 9px; font-size: 12.5px; font-weight: 600; color: var(--es-ink-2); gap: 6px;
}
.es-root .es-tab-trigger:hover { color: var(--es-ink); }
.es-root .es-tab-panel { margin-top: 14px; outline: none; }
.es-tab-body { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.es-card {
  background: var(--es-surface); border: 1px solid var(--es-border); border-radius: 16px;
  padding: 18px 18px 17px; min-width: 0; box-shadow: 0 1px 2px color-mix(in srgb, #000000 4%, transparent);
}
.es-card--soft { background: var(--es-surface-2); box-shadow: none; }
.es-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 12px; flex-wrap: wrap; margin-bottom: 13px; }
.es-card-heading { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1 1 300px; }
.es-card-title { margin: 0; font-size: 14.5px; font-weight: 660; letter-spacing: -0.01em; line-height: 1.35; }
.es-card-desc { margin: 0; color: var(--es-ink-2); font-size: 12.3px; line-height: 1.55; max-width: 72ch; }
.es-card-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.es-badge {
  display: inline-flex; align-items: center; gap: 3px; font-size: 10.5px; line-height: 1.3; font-weight: 600;
  padding: 2px 7px; border-radius: 999px; background: var(--es-surface-2); color: var(--es-ink-2);
  border: 1px solid var(--es-border); white-space: nowrap;
}
.es-badge--brand { background: var(--es-brand-soft); color: var(--es-brand); border-color: color-mix(in srgb, var(--es-brand) 22%, transparent); }
.es-badge--success { background: color-mix(in srgb, var(--es-success) 10%, var(--es-surface)); color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 22%, transparent); }
.es-badge--warn { background: color-mix(in srgb, var(--es-warn) 9%, var(--es-surface)); color: var(--es-warn); border-color: color-mix(in srgb, var(--es-warn) 22%, transparent); }
.es-badge--error { background: color-mix(in srgb, var(--es-error) 9%, var(--es-surface)); color: var(--es-error); border-color: color-mix(in srgb, var(--es-error) 22%, transparent); }
.es-mode-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; }
.es-mode-option {
  position: relative; display: flex; align-items: flex-start; gap: 10px; text-align: left;
  padding: 12px 12px 11px; border-radius: 12px; border: 1px solid var(--es-border);
  background: var(--es-surface); color: inherit; cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}
.es-mode-option:hover { border-color: var(--es-border-strong); background: var(--es-surface-2); }
.es-mode-option.is-active {
  border-color: color-mix(in srgb, var(--es-brand) 55%, var(--es-border));
  background: color-mix(in srgb, var(--es-brand) 6%, var(--es-surface));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--es-brand) 22%, transparent);
}
.es-mode-option:focus-visible { outline: 2px solid color-mix(in srgb, var(--es-brand) 45%, transparent); outline-offset: 2px; }
.es-mode-icon {
  width: 28px; height: 28px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
  background: var(--es-surface-2); color: var(--es-ink-2); flex-shrink: 0;
}
.es-mode-option.is-active .es-mode-icon { background: var(--es-brand); color: #ffffff; }
.es-mode-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; padding-right: 14px; }
.es-mode-title { font-weight: 650; font-size: 12.8px; line-height: 1.35; }
.es-mode-desc { color: var(--es-ink-2); font-size: 11.5px; line-height: 1.5; }
.es-radio-dot {
  position: absolute; right: 11px; top: 13px; width: 14px; height: 14px; border-radius: 50%;
  border: 1.5px solid var(--es-border-strong); background: var(--es-surface);
}
.es-mode-option.is-active .es-radio-dot {
  border-color: var(--es-brand);
  background: radial-gradient(circle, var(--es-brand) 0 40%, transparent 46%);
}
.es-inline-field {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  margin-top: 12px; padding-top: 12px; border-top: 1px dashed var(--es-border);
}
.es-inline-field .es-select-root { width: 220px; max-width: 100%; }
.es-inline-warning {
  margin: 0 0 10px; padding: 8px 10px; border-radius: 8px;
  background: color-mix(in srgb, var(--es-warn) 9%, var(--es-surface));
  color: var(--es-warn); border: 1px solid color-mix(in srgb, var(--es-warn) 25%, transparent);
  font-size: 12px; line-height: 1.5;
}
.es-engine-groups { display: flex; flex-direction: column; gap: 15px; }
.es-group-label {
  display: flex; align-items: center; gap: 6px; margin-bottom: 8px;
  font-size: 11.3px; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; color: var(--es-ink-2);
}
.es-group-count { font-weight: 500; letter-spacing: 0; opacity: 0.8; }
.es-engine-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
.es-engine {
  display: flex; justify-content: space-between; gap: 9px; min-width: 0;
  border: 1px solid var(--es-border); border-radius: 12px; padding: 11px 12px; background: var(--es-surface);
  transition: border-color 150ms ease, background-color 150ms ease;
}
.es-engine:hover { border-color: var(--es-border-strong); }
.es-engine.is-on {
  border-color: color-mix(in srgb, var(--es-brand) 27%, var(--es-border));
  background: color-mix(in srgb, var(--es-brand) 3%, var(--es-surface));
}
.es-engine-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.es-engine-head { display: flex; align-items: center; gap: 7px; min-width: 0; flex-wrap: wrap; }
.es-engine-name { font-weight: 650; font-size: 12.8px; line-height: 1.35; }
.es-engine-id, .es-tool-id, .es-order-id {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.3px;
  color: var(--es-ink-2); background: var(--es-surface-2); border-radius: 5px; padding: 0 5px; line-height: 1.65;
}
.es-engine-desc { margin: 0; color: var(--es-ink-2); font-size: 11.5px; line-height: 1.5; overflow-wrap: anywhere; }
.es-engine-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
.es-engine-hint { margin: 1px 0 0; color: var(--es-warn); font-size: 11px; line-height: 1.45; }
.es-engine-side { display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; gap: 6px; flex-shrink: 0; }
.es-root .es-test-btn {
  min-width: 44px; height: 26px; padding: 0 9px; font-size: 11px; font-weight: 600; gap: 4px; color: var(--es-ink-2);
}
.es-test-result { margin: 2px 0 0; font-size: 11px; line-height: 1.45; overflow-wrap: anywhere; }
.es-test-result.is-ok { color: var(--es-success); }
.es-test-result.is-fail { color: var(--es-error); }
.es-spin { animation: es-spin 0.9s linear infinite; }
@keyframes es-spin { to { transform: rotate(360deg); } }
.es-toggle {
  position: relative; display: inline-flex; align-items: center; flex-shrink: 0;
  width: 38px; height: 22px; padding: 2px; border-radius: 999px;
  border: 1px solid var(--es-border-strong); background: var(--es-surface-2); cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.es-toggle--sm { width: 34px; height: 20px; }
.es-toggle.is-on { background: var(--es-brand); border-color: var(--es-brand); }
.es-toggle:disabled { opacity: 0.5; cursor: not-allowed; }
.es-toggle:focus-visible { outline: 2px solid color-mix(in srgb, var(--es-brand) 45%, transparent); outline-offset: 2px; }
.es-toggle-knob {
  width: 16px; height: 16px; border-radius: 50%; background: #ffffff;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.25); transition: transform 180ms ease;
}
.es-toggle--sm .es-toggle-knob { width: 14px; height: 14px; }
.es-toggle.is-on .es-toggle-knob { transform: translateX(16px); }
.es-toggle--sm.is-on .es-toggle-knob { transform: translateX(14px); }
.es-order-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; max-height: 320px; overflow: auto; }
.es-order-row { display: flex; align-items: center; gap: 8px; min-height: 34px; padding: 0 4px 0 6px; border-radius: 8px; }
.es-order-row:hover { background: var(--es-surface-2); }
.es-order-row.is-off { color: var(--es-ink-2); }
.es-order-index { width: 20px; text-align: right; font-size: 11px; color: var(--es-ink-2); font-variant-numeric: tabular-nums; }
.es-order-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--es-border-strong); flex-shrink: 0; }
.es-order-dot.is-on { background: var(--es-success); }
.es-order-name { font-size: 12.5px; font-weight: 550; min-width: 7em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.es-order-disabled { font-size: 10.5px; color: var(--es-ink-2); }
.es-order-actions { margin-left: auto; display: inline-flex; gap: 2px; }
.es-icon-btn {
  width: 26px; height: 26px; border: 0; background: transparent; color: var(--es-ink-2);
  border-radius: 7px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; padding: 0;
}
.es-icon-btn:hover:not(:disabled) { background: var(--es-surface-2); color: var(--es-ink); }
.es-icon-btn:disabled { opacity: 0.3; cursor: default; }
.es-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 16px; }
.es-form-grid--three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.es-form-grid--four { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.es-form-grid + .es-form-grid { margin-top: 14px; }
.es-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.es-field--wide { grid-column: 1 / -1; }
.es-field-stack { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.es-field-label { font-size: 12px; font-weight: 600; color: var(--es-ink); }
.es-field-hint { font-size: 11.2px; line-height: 1.5; color: var(--es-ink-2); margin-top: -1px; }
.es-input, .es-textarea {
  width: 100%; border: 1px solid var(--es-border-strong); border-radius: 9px;
  background: var(--es-surface); color: var(--es-ink); font-size: 12.5px; line-height: 1.45;
  padding: 8px 10px; outline: none; transition: border-color 150ms ease, box-shadow 150ms ease;
}
.es-input { height: 36px; padding-top: 0; padding-bottom: 0; }
.es-textarea { resize: vertical; min-height: 76px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11.8px; line-height: 1.55; }
.es-input:focus, .es-textarea:focus {
  border-color: color-mix(in srgb, var(--es-brand) 65%, var(--es-border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--es-brand) 14%, transparent);
}
.es-input:disabled, .es-textarea:disabled { opacity: 0.55; cursor: not-allowed; background: var(--es-surface-2); }
.es-input::placeholder, .es-textarea::placeholder { color: color-mix(in srgb, var(--es-ink-2) 70%, transparent); }
.es-select-root { position: relative; width: 100%; }
.es-root .es-select-trigger {
  height: 36px; padding: 0 10px 0 11px; border-radius: 9px; border: 1px solid var(--es-border-strong);
  background: var(--es-surface); color: var(--es-ink); font-size: 12.5px; font-weight: 500;
}
.es-root .es-select-trigger:hover { border-color: color-mix(in srgb, var(--es-brand) 45%, var(--es-border-strong)); }
.es-root .es-select-content {
  border-radius: 11px; border: 1px solid var(--es-border); background: var(--es-overlay);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.14); z-index: 40;
}
.es-option-row { display: flex; align-items: flex-start; gap: 11px; padding: 2px 0; }
.es-option-row--flush { padding: 0; }
.es-option-row + .es-option-row { margin-top: 13px; padding-top: 13px; border-top: 1px solid var(--es-border); }
.es-option-icon {
  width: 30px; height: 30px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center;
  background: var(--es-brand-soft); color: var(--es-brand); flex-shrink: 0; margin-top: 1px;
}
.es-option-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.es-option-title-row { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.es-option-title { font-weight: 650; font-size: 12.8px; }
.es-option-desc { margin: 0; font-size: 12px; line-height: 1.55; color: var(--es-ink-2); max-width: 72ch; }
.es-option-state { margin: 2px 0 0; font-size: 11.3px; color: var(--es-ink-2); }
.es-option-state.is-on { color: var(--es-success); }
.es-pref-options { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--es-border); display: flex; flex-direction: column; gap: 13px; }
.es-pref-options .es-option-row + .es-option-row { margin-top: 0; padding-top: 13px; }
.es-inline-select { width: 170px; flex-shrink: 0; }
.es-cache-row { display: flex; align-items: flex-end; gap: 12px; margin-top: 13px; padding-top: 13px; border-top: 1px solid var(--es-border); }
.es-cache-row .es-field { width: 190px; }
.es-integration-list { display: flex; flex-direction: column; }
.es-integration-row { display: flex; align-items: center; gap: 11px; padding: 10px 0; }
.es-integration-row + .es-integration-row { border-top: 1px solid var(--es-border); }
.es-integration-row:first-child { padding-top: 0; }
.es-integration-row:last-child { padding-bottom: 0; }
.es-integration-icon {
  width: 32px; height: 32px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center;
  background: var(--es-surface-2); color: var(--es-ink-2); flex-shrink: 0;
}
.es-integration-icon.is-on { background: color-mix(in srgb, var(--es-success) 12%, var(--es-surface)); color: var(--es-success); }
.es-integration-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.es-integration-name-row { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.es-integration-name { font-weight: 650; font-size: 12.8px; }
.es-integration-current { font-size: 11.3px; color: var(--es-ink-2); overflow-wrap: anywhere; }
.es-tool-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
.es-tool {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;
  border: 1px solid var(--es-border); border-radius: 12px; padding: 11px 12px; background: var(--es-surface);
  opacity: 0.72; transition: opacity 150ms ease, border-color 150ms ease, background-color 150ms ease;
}
.es-tool.is-on {
  opacity: 1; border-color: color-mix(in srgb, var(--es-brand) 24%, var(--es-border));
  background: color-mix(in srgb, var(--es-brand) 2.5%, var(--es-surface));
}
.es-tool-main { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.es-tool-head { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.es-tool-name { font-weight: 650; font-size: 12.8px; }
.es-tool-desc { margin: 0; color: var(--es-ink-2); font-size: 11.5px; line-height: 1.5; }
.es-foot { display: flex; align-items: flex-start; gap: 6px; padding: 2px 4px 0; color: var(--es-ink-2); font-size: 11.3px; line-height: 1.5; }
.es-foot svg { flex-shrink: 0; margin-top: 2px; color: var(--es-success); }
.es-root--center { align-items: center; justify-content: center; padding: 32px; }
.es-state-box {
  display: flex; flex-direction: column; gap: 10px; align-items: center; text-align: center;
  padding: 24px 26px; border: 1px solid var(--es-border); background: var(--es-surface);
  border-radius: 16px; color: var(--es-ink-2); max-width: 460px;
}
.es-state-box code { font-size: 11.5px; max-width: 100%; overflow-wrap: anywhere; }
.es-state-box--error strong { color: var(--es-ink); font-size: 14px; }
.es-root--embed { height: auto; background: transparent; }
.es-summary {
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  border: 1px solid var(--es-border); border-radius: 14px; background: var(--es-surface);
  padding: 14px 16px; color: var(--es-ink);
}
.es-summary-main { display: flex; align-items: flex-start; gap: 11px; min-width: 0; flex: 1 1 320px; }
.es-summary-mark { width: 34px; height: 34px; flex-shrink: 0; display: inline-flex; }
.es-summary-copy { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.es-summary-title { margin: 0; font-size: 14px; font-weight: 660; }
.es-summary-desc { margin: 0; color: var(--es-ink-2); font-size: 12.2px; line-height: 1.5; }
.es-summary-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 3px; }
@media (max-width: 760px) {
  .es-shell { padding-left: 14px; padding-right: 14px; }
  .es-mode-grid, .es-engine-grid, .es-tool-grid, .es-form-grid, .es-form-grid--three, .es-form-grid--four { grid-template-columns: 1fr; }
  .es-card { padding: 15px 14px; border-radius: 14px; }
  .es-head-actions { width: 100%; margin-left: 0; justify-content: flex-start; }
  .es-header { gap: 10px; }
  .es-integration-row { flex-wrap: wrap; }
  .es-integration-row > button { margin-left: 43px; }
  .es-cache-row { flex-wrap: wrap; }
  .es-option-row { flex-wrap: wrap; }
  .es-option-row > .es-toggle, .es-option-row > .es-inline-select { margin-left: 41px; }
  .es-order-name { min-width: 5.5em; }
}
@media (max-width: 480px) {
  .es-title { font-size: 19px; }
  .es-engine { flex-direction: column; }
  .es-engine-side { flex-direction: row; align-items: center; }
}
@media (prefers-reduced-motion: reduce) {
  .es-root *, .es-root *::before, .es-root *::after { transition-duration: 0.01ms !important; }
  .es-spin { animation-duration: 2.4s; }
}
`;
