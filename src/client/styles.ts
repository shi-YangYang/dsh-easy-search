/** Easy Search panel styles: DSH theme tokens only; typography starts at 13px and body copy is 15px. */
export const CSS = `
.es-root {
  --es-bg: var(--dsw-alias-bg-base);
  --es-surface: var(--dsw-alias-bg-layer-1);
  --es-surface-2: var(--dsw-alias-bg-layer-2);
  --es-overlay: var(--dsw-alias-bg-overlay);
  --es-border: var(--dsw-alias-border-l1);
  --es-border-strong: var(--dsw-alias-border-l2);
  --es-ink: var(--dsw-alias-label-primary);
  --es-ink-2: var(--dsw-alias-label-secondary);
  --es-brand: var(--dsw-alias-brand-primary);
  --es-on-brand: var(--dsw-alias-bg-base);
  --es-brand-soft: color-mix(in srgb, var(--es-brand) 10%, transparent);
  --es-success: var(--dsw-alias-state-success-primary);
  --es-warn: var(--dsw-alias-state-warn-primary);
  --es-error: var(--dsw-alias-state-error-primary);
  --es-idle: var(--dsw-alias-state-idle-primary);
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  color: var(--es-ink);
  background: var(--es-bg);
  font-size: 15px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
.es-root * { box-sizing: border-box; }
.es-root--center { align-items: center; justify-content: center; padding: 32px; }
.es-scroll { flex: 1; min-height: 0; overflow: auto; }
.es-shell {
  width: 100%; max-width: 1040px; margin: 0 auto;
  padding: 28px 32px 48px; display: flex; flex-direction: column; gap: 18px;
}
.es-header { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
.es-brand { display: flex; align-items: center; gap: 14px; min-width: 0; }
.es-brand-mark { display: inline-flex; flex-shrink: 0; border-radius: 14px; box-shadow: 0 8px 22px color-mix(in srgb, var(--es-brand) 16%, transparent); }
.es-brand-copy { min-width: 0; }
.es-title-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.es-title { margin: 0; font-size: 26px; line-height: 1.2; font-weight: 720; letter-spacing: -0.02em; }
.es-version {
  font-size: 13px; line-height: 1.4; font-weight: 600; color: var(--es-ink-2);
  padding: 3px 10px; border-radius: 999px; background: var(--es-surface-2); border: 1px solid var(--es-border);
}
.es-tagline { margin: 4px 0 0; color: var(--es-ink-2); font-size: 15px; line-height: 1.5; }
.es-head-actions { display: flex; align-items: center; justify-content: flex-end; gap: 10px; flex-wrap: wrap; }
.es-unsaved { color: var(--es-warn); font-size: 14px; font-weight: 600; }
.es-spin { animation: es-spin 0.9s linear infinite; }
@keyframes es-spin { to { transform: rotate(360deg); } }

.es-message {
  display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: 14px;
  border: 1px solid var(--es-border); background: var(--es-surface); color: var(--es-ink); font-size: 15px; line-height: 1.5;
}
.es-message--success { color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 28%, var(--es-border)); background: color-mix(in srgb, var(--es-success) 7%, var(--es-surface)); }
.es-message--error { color: var(--es-error); border-color: color-mix(in srgb, var(--es-error) 28%, var(--es-border)); background: color-mix(in srgb, var(--es-error) 7%, var(--es-surface)); }
.es-message--info { color: var(--es-ink-2); }
.es-message-icon { display: inline-flex; flex-shrink: 0; }
.es-message-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.es-root .es-message-close { color: inherit; margin: -4px -8px -4px 0; }

.es-tabs-root { width: 100%; min-width: 0; }
.es-tabs-list-wrap { width: fit-content; max-width: 100%; }
.es-root .es-tabs-list { background: var(--es-surface-2); border: 1px solid var(--es-border); border-radius: 14px; padding: 4px; gap: 4px; }
.es-root .es-tab-panel { margin-top: 18px; outline: none; }
.es-tab-body { display: flex; flex-direction: column; gap: 18px; min-width: 0; }
.es-tab-lead { margin: 0; color: var(--es-ink-2); font-size: 15px; line-height: 1.6; max-width: 78ch; }

.es-card {
  background: var(--es-surface); border: 1px solid var(--es-border); border-radius: 18px;
  padding: 24px; min-width: 0; box-shadow: 0 1px 2px color-mix(in srgb, var(--es-ink) 4%, transparent);
}
.es-card--soft { background: var(--es-surface-2); box-shadow: none; }
.es-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px 18px; flex-wrap: wrap; margin-bottom: 18px; }
.es-card-heading { display: flex; flex-direction: column; gap: 6px; min-width: 0; flex: 1 1 280px; }
.es-card-title { margin: 0; font-size: 19px; line-height: 1.35; font-weight: 700; letter-spacing: -0.01em; }
.es-card-desc { margin: 0; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.6; max-width: 70ch; }
.es-card-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.es-badge {
  display: inline-flex; align-items: center; gap: 4px; font-size: 13px; line-height: 1.35; font-weight: 600;
  padding: 4px 10px; border-radius: 999px; background: var(--es-surface-2); color: var(--es-ink-2);
  border: 1px solid var(--es-border); white-space: nowrap;
}
.es-badge-icon { display: inline-flex; }
.es-badge--brand { background: var(--es-brand-soft); color: var(--es-brand); border-color: color-mix(in srgb, var(--es-brand) 22%, transparent); }
.es-badge--success { background: color-mix(in srgb, var(--es-success) 10%, var(--es-surface)); color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 24%, transparent); }
.es-badge--warn { background: color-mix(in srgb, var(--es-warn) 9%, var(--es-surface)); color: var(--es-warn); border-color: color-mix(in srgb, var(--es-warn) 24%, transparent); }
.es-badge--error { background: color-mix(in srgb, var(--es-error) 9%, var(--es-surface)); color: var(--es-error); border-color: color-mix(in srgb, var(--es-error) 24%, transparent); }

.es-inline-warning {
  margin: 0; padding: 12px 16px; border-radius: 12px; background: color-mix(in srgb, var(--es-warn) 9%, var(--es-surface));
  color: var(--es-warn); border: 1px solid color-mix(in srgb, var(--es-warn) 25%, transparent); font-size: 14.5px; line-height: 1.55;
}

.es-hero {
  display: flex; flex-direction: column; gap: 22px; padding: 28px 30px; border-radius: 22px;
  border: 1px solid var(--es-border); background: var(--es-surface);
  box-shadow: 0 10px 30px color-mix(in srgb, var(--es-ink) 5%, transparent);
}
.es-hero.is-ready { border-color: color-mix(in srgb, var(--es-success) 24%, var(--es-border)); background: color-mix(in srgb, var(--es-success) 4%, var(--es-surface)); }
.es-hero.is-pending { border-color: color-mix(in srgb, var(--es-brand) 22%, var(--es-border)); }
.es-hero-top { display: flex; align-items: flex-start; gap: 16px; }
.es-hero-icon {
  width: 52px; height: 52px; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  background: var(--es-brand-soft); color: var(--es-brand);
}
.es-hero.is-ready .es-hero-icon { background: color-mix(in srgb, var(--es-success) 12%, var(--es-surface)); color: var(--es-success); }
.es-hero-copy { min-width: 0; }
.es-hero-title { margin: 0; font-size: 25px; line-height: 1.3; font-weight: 720; letter-spacing: -0.015em; }
.es-hero-desc { margin: 8px 0 0; color: var(--es-ink-2); font-size: 15.5px; line-height: 1.65; max-width: 68ch; }
.es-hero-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.es-hero-status { display: flex; align-items: center; gap: 10px 22px; flex-wrap: wrap; padding-top: 18px; border-top: 1px solid var(--es-border); }
.es-status-item { display: inline-flex; align-items: center; gap: 7px; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.5; }
.es-hero.is-ready .es-hero-status .es-status-item:nth-child(2) { color: var(--es-success); }

.es-strategy-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 28px; }
.es-strategy-item { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.es-strategy-icon {
  width: 38px; height: 38px; border-radius: 11px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  background: var(--es-brand-soft); color: var(--es-brand);
}
.es-strategy-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.es-strategy-title { font-size: 15.5px; line-height: 1.45; font-weight: 650; }
.es-strategy-desc { color: var(--es-ink-2); font-size: 14.5px; line-height: 1.6; }
.es-home-foot { margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--es-border); }
.es-home-note { color: var(--es-ink-2); font-size: 14px; line-height: 1.6; }

.es-sections { display: flex; flex-direction: column; gap: 12px; }
.es-section { position: relative; border-radius: 18px; background: var(--es-surface); border: 1px solid var(--es-border); overflow: visible; }
.es-section[data-state="open"] { z-index: 5; }
.es-section:has([role="listbox"][aria-hidden="false"]) { z-index: 80; }
.es-root .es-section-trigger {
  width: 100%; min-height: 76px; height: auto; padding: 16px 20px; border-radius: 18px;
  display: flex; align-items: center; justify-content: flex-start; gap: 14px; text-align: left;
  white-space: normal; background: var(--es-surface); color: var(--es-ink); font-size: 15px; font-weight: 600;
}
.es-root .es-section-trigger:hover { background: color-mix(in srgb, var(--es-ink) 4%, var(--es-surface)); }
.es-section-icon {
  width: 40px; height: 40px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  background: var(--es-surface-2); color: var(--es-ink-2);
}
.es-section-heading { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
.es-section-title { font-size: 17px; line-height: 1.4; font-weight: 680; }
.es-section-summary { font-size: 14px; line-height: 1.5; font-weight: 450; color: var(--es-ink-2); overflow-wrap: anywhere; }
.es-section-chevron { flex-shrink: 0; color: var(--es-ink-2); transition: transform 180ms ease; }
.es-section[data-state="open"] > .es-section-trigger .es-section-chevron { transform: rotate(180deg); }
.es-section-content { overflow: visible; }
.es-section-content[data-state="open"] { animation: es-reveal 180ms ease-out; }
@keyframes es-reveal { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
.es-section-inner { padding: 4px 22px 24px; border-top: 1px solid var(--es-border); }
.es-section-inner .es-section { background: var(--es-surface); box-shadow: none; border-radius: 14px; }
.es-root .es-section-inner .es-section-trigger { min-height: 64px; padding: 12px 16px; border-radius: 14px; }
.es-root .es-section-inner .es-section-trigger .es-section-icon { width: 34px; height: 34px; border-radius: 10px; }
.es-root .es-section-inner .es-section-trigger .es-section-title { font-size: 15.5px; }
.es-root .es-section-inner .es-section-inner { padding: 4px 18px 20px; }
.es-stack { display: flex; flex-direction: column; gap: 18px; padding-top: 18px; min-width: 0; }
.es-section-lead { margin: 0; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.65; max-width: 78ch; }
.es-subsection { display: flex; flex-direction: column; gap: 14px; }
.es-subsection-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
.es-subsection-title { margin: 0 0 4px; font-size: 17px; line-height: 1.4; font-weight: 680; }

.es-root .es-input-label { padding-left: 0; font-size: 14px; font-weight: 600; color: var(--es-ink); }
.es-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.es-field-label { font-size: 14px; font-weight: 600; color: var(--es-ink); line-height: 1.45; }
.es-hint { margin: 0; color: var(--es-ink-2); font-size: 13.5px; line-height: 1.55; }
.es-hint--block { margin-top: -2px; }
.es-input-control { color: var(--es-ink); }
.es-root input[type="number"]::-webkit-inner-spin-button,
.es-root input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.es-root input[type="number"] { -moz-appearance: textfield; appearance: textfield; }
.es-select-root { width: 100%; }
.es-select-trigger { border-radius: 12px; }
.es-select-content { z-index: 80; }
.es-grid { display: grid; gap: 20px 22px; min-width: 0; }
.es-grid--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.es-grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.es-inline-setting { display: flex; flex-direction: column; gap: 8px; padding: 16px 18px; border-radius: 14px; background: var(--es-surface-2); border: 1px solid var(--es-border); max-width: 420px; }
.es-inline-label { font-size: 14px; font-weight: 600; }

.es-choice-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.es-choice {
  position: relative; display: flex; align-items: flex-start; gap: 12px; text-align: left; min-height: 118px;
  padding: 16px; border-radius: 15px; border: 1px solid var(--es-border); background: var(--es-surface); color: inherit; cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}
.es-choice:hover { border-color: var(--es-border-strong); background: var(--es-surface-2); }
.es-choice[data-state="checked"] {
  border-color: color-mix(in srgb, var(--es-brand) 55%, var(--es-border));
  background: color-mix(in srgb, var(--es-brand) 6%, var(--es-surface));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--es-brand) 20%, transparent);
}
.es-choice:focus-visible { outline: 2px solid color-mix(in srgb, var(--es-brand) 55%, transparent); outline-offset: 2px; }
.es-choice-icon { width: 36px; height: 36px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; background: var(--es-surface-2); color: var(--es-ink-2); flex-shrink: 0; }
.es-choice[data-state="checked"] .es-choice-icon { background: var(--es-brand); color: var(--es-on-brand); }
.es-choice-copy { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding-right: 18px; }
.es-choice-title { font-size: 15.5px; line-height: 1.4; font-weight: 650; }
.es-choice-desc { font-size: 14px; line-height: 1.55; color: var(--es-ink-2); }
.es-choice-indicator { position: absolute; right: 13px; top: 14px; width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--es-border-strong); color: transparent; background: var(--es-surface); }
.es-choice[data-state="checked"] .es-choice-indicator { border-color: var(--es-brand); background: var(--es-brand); color: var(--es-on-brand); }

.es-root .es-switch {
  position: relative; width: 48px; height: 28px; padding: 0; border-radius: 999px; border: 1px solid var(--es-border-strong);
  background: var(--es-surface-2); cursor: pointer; flex-shrink: 0; transition: background-color 160ms ease, border-color 160ms ease;
}
.es-root .es-switch[data-state="checked"] { background: var(--es-brand); border-color: var(--es-brand); }
.es-root .es-switch:disabled { opacity: 0.5; cursor: not-allowed; }
.es-root .es-switch:focus-visible { outline: 2px solid color-mix(in srgb, var(--es-brand) 50%, transparent); outline-offset: 2px; }
.es-switch-thumb {
  display: block; width: 22px; height: 22px; border-radius: 50%; background: var(--es-on-brand);
  box-shadow: 0 1px 3px color-mix(in srgb, var(--es-ink) 28%, transparent);
  transform: translateX(2px); transition: transform 160ms ease;
}
.es-root .es-switch[data-state="checked"] .es-switch-thumb { transform: translateX(22px); }

.es-section-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px 16px; flex-wrap: wrap; }
.es-toolbar-count { color: var(--es-ink-2); font-size: 14.5px; line-height: 1.5; }
.es-toolbar-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.es-source-groups { display: flex; flex-direction: column; gap: 22px; }
.es-group-label { font-size: 14px; font-weight: 680; color: var(--es-ink-2); margin-bottom: 10px; }
.es-source-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.es-source { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; padding: 16px; border-radius: 15px; border: 1px solid var(--es-border); background: var(--es-surface); min-width: 0; }
.es-source.is-on { border-color: color-mix(in srgb, var(--es-brand) 26%, var(--es-border)); background: color-mix(in srgb, var(--es-brand) 3%, var(--es-surface)); }
.es-source-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.es-source-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.es-source-name { font-size: 16px; line-height: 1.4; font-weight: 660; }
.es-source-desc { margin: 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.6; overflow-wrap: anywhere; }
.es-source-hint { margin: 0; color: var(--es-warn); font-size: 13.5px; line-height: 1.55; }
.es-source-side { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; flex-shrink: 0; }
.es-test-result { margin: 2px 0 0; font-size: 13.5px; line-height: 1.55; overflow-wrap: anywhere; }
.es-test-result.is-ok { color: var(--es-success); }
.es-test-result.is-fail { color: var(--es-error); }

.es-order-list { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-direction: column; gap: 2px; max-height: 380px; overflow: auto; }
.es-order-row { display: flex; align-items: center; gap: 10px; min-height: 46px; padding: 0 4px 0 8px; border-radius: 10px; font-size: 14.5px; }
.es-order-row:hover { background: var(--es-surface-2); }
.es-order-row.is-off { color: var(--es-ink-2); }
.es-order-index { width: 24px; text-align: right; font-size: 13.5px; color: var(--es-ink-2); font-variant-numeric: tabular-nums; }
.es-order-name { flex: 1; min-width: 0; font-weight: 560; }
.es-order-disabled { color: var(--es-ink-2); font-size: 13.5px; }
.es-order-actions { display: flex; align-items: center; gap: 2px; flex-shrink: 0; }

.es-panel { background: var(--es-surface); border: 1px solid var(--es-border); border-radius: 16px; padding: 18px 20px; min-width: 0; }
.es-divided { padding-top: 2px; padding-bottom: 2px; }
.es-divided > * + * { border-top: 1px solid var(--es-border); }
.es-divided > .es-setting-row { padding-top: 18px; padding-bottom: 18px; }
.es-integration-list { display: flex; flex-direction: column; gap: 2px; margin-top: 12px; }
.es-integration-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 10px 0; }
.es-integration-icon { width: 38px; height: 38px; border-radius: 11px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; background: var(--es-surface-2); color: var(--es-ink-2); }
.es-integration-icon.is-on { background: color-mix(in srgb, var(--es-success) 12%, var(--es-surface)); color: var(--es-success); }
.es-integration-main { display: flex; align-items: center; gap: 10px; flex: 1 1 180px; min-width: 0; flex-wrap: wrap; }
.es-integration-name { font-size: 15.5px; font-weight: 620; }
.es-tool-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.es-tool { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 15px 16px; border-radius: 14px; border: 1px solid var(--es-border); background: var(--es-surface); }
.es-tool.is-on { border-color: color-mix(in srgb, var(--es-brand) 22%, var(--es-border)); }
.es-tool-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.es-tool-name { font-size: 15.5px; line-height: 1.45; font-weight: 640; }
.es-tool-desc { margin: 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.58; }

.es-setting-row { display: flex; align-items: flex-start; gap: 14px; padding: 16px 0; min-width: 0; }
.es-setting-icon { width: 40px; height: 40px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; background: var(--es-brand-soft); color: var(--es-brand); }
.es-setting-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.es-setting-title { font-size: 15.5px; line-height: 1.45; font-weight: 650; }
.es-setting-desc { margin: 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.6; max-width: 72ch; }
.es-setting-state { margin: 2px 0 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.55; }
.es-setting-state.is-on { color: var(--es-success); }
.es-cache-line { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-top: 8px; color: var(--es-ink-2); font-size: 14px; }

.es-reset-panel { display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; background: var(--es-surface-2); }
.es-reset-copy { min-width: 0; flex: 1 1 320px; }
.es-reset-title { margin: 0; font-size: 17px; line-height: 1.4; font-weight: 680; }
.es-reset-desc { margin: 4px 0 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.6; max-width: 66ch; }
.es-reset-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

.es-state-box { display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; max-width: 460px; padding: 28px; border-radius: 18px; border: 1px solid var(--es-border); background: var(--es-surface); color: var(--es-ink-2); font-size: 15px; }
.es-state-box strong { color: var(--es-ink); font-size: 18px; }
.es-state-box code { font-size: 13.5px; overflow-wrap: anywhere; }

.es-root--embed { height: auto; background: transparent; }
.es-summary { display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; padding: 6px 2px; }
.es-summary-main { display: flex; align-items: flex-start; gap: 14px; min-width: 0; flex: 1 1 320px; }
.es-summary-mark { display: inline-flex; flex-shrink: 0; }
.es-summary-copy { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.es-summary-title { margin: 0; font-size: 19px; line-height: 1.35; font-weight: 700; }
.es-summary-desc { margin: 0; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.6; max-width: 68ch; }
.es-summary-chips { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
.es-chip { display: inline-flex; align-items: center; gap: 6px; color: var(--es-ink-2); font-size: 13.5px; line-height: 1.4; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--es-border); background: var(--es-surface-2); }
.es-chip.is-on { color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 24%, var(--es-border)); background: color-mix(in srgb, var(--es-success) 7%, var(--es-surface)); }

@media (max-width: 900px) {
  .es-shell { padding: 22px 20px 36px; }
  .es-grid--3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .es-choice-grid { grid-template-columns: 1fr; }
  .es-choice { min-height: 0; }
  .es-strategy-list { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .es-shell { padding: 18px 14px 30px; gap: 14px; }
  .es-title { font-size: 23px; }
  .es-hero { padding: 22px 18px; border-radius: 18px; }
  .es-hero-title { font-size: 22px; }
  .es-hero-top { gap: 12px; }
  .es-hero-icon { width: 44px; height: 44px; border-radius: 13px; }
  .es-card { padding: 18px 16px; border-radius: 16px; }
  .es-section-inner { padding: 4px 16px 20px; }
  .es-root .es-section-trigger { padding: 14px 16px; gap: 12px; min-height: 70px; }
  .es-section-icon { width: 36px; height: 36px; border-radius: 11px; }
  .es-source-grid, .es-tool-grid, .es-grid--2, .es-grid--3 { grid-template-columns: 1fr; }
  .es-source { padding: 14px; }
  .es-panel { padding: 14px 16px; }
  .es-setting-row { gap: 12px; }
  .es-setting-icon { width: 36px; height: 36px; border-radius: 11px; }
  .es-head-actions { justify-content: flex-start; }
  .es-summary { align-items: flex-start; }
}
`;
