import { createElement as h, Fragment, type ReactNode } from "react";
import { Check, Minus, X } from "lucide-react";
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from "./beui/components/motion/select.js";

export type MessageKind = "success" | "error" | "info";

export function Message({ kind, text, onClose }: { kind: MessageKind; text: string; onClose?: () => void }) {
  if (!text) return null;
  const Icon = kind === "success" ? Check : kind === "error" ? X : Minus;
  return (
    <div className={`es-message es-message--${kind}`} role={kind === "error" ? "alert" : "status"}>
      <span className="es-message-icon" aria-hidden="true"><Icon size={15} strokeWidth={2.4} /></span>
      <span className="es-message-text">{text}</span>
      {onClose ? (
        <button type="button" className="es-message-close" aria-label="Close" onClick={onClose}>
          <X size={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export function Card({
  title, desc, actions, children, className = "", tone = "default",
}: {
  title?: string;
  desc?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "default" | "soft";
}) {
  return (
    <section className={`es-card${tone === "soft" ? " es-card--soft" : ""}${className ? ` ${className}` : ""}`}>
      {title || desc || actions ? (
        <header className="es-card-head">
          <div className="es-card-heading">
            {title ? <h2 className="es-card-title">{title}</h2> : null}
            {desc ? <p className="es-card-desc">{desc}</p> : null}
          </div>
          {actions ? <div className="es-card-actions">{actions}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export function Badge({
  children, tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "brand" | "success" | "warn" | "error";
}) {
  return <span className={`es-badge es-badge--${tone}`}>{children}</span>;
}

export function Toggle({
  checked, onChange, label, disabled = false, size = "md",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      disabled={disabled}
      className={`es-toggle es-toggle--${size}${checked ? " is-on" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className="es-toggle-knob" aria-hidden="true" />
    </button>
  );
}

export function Field({
  label, hint, children, wide = false,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`es-field${wide ? " es-field--wide" : ""}`}>
      <span className="es-field-label">{label}</span>
      {children}
      {hint ? <span className="es-field-hint">{hint}</span> : null}
    </div>
  );
}

export function SettingSelect({
  value, onChange, options, ariaLabel, disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled} className="es-select-root">
      <SelectTrigger className="es-select-trigger" ariaLabel={ariaLabel}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="es-select-content">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function NumberField({
  value, onChange, min, max, ariaLabel, disabled = false,
}: {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <input
      className="es-input es-input--number"
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
      step={1}
      value={Number.isFinite(Number(value)) ? String(value) : ""}
      aria-label={ariaLabel}
      disabled={disabled}
      onChange={(event) => {
        const next = Number(event.target.value);
        onChange(Number.isFinite(next) ? next : min);
      }}
    />
  );
}

export function asList(value: string): string[] {
  return [...new Set(value.split(/\r?\n|,\s*/).map((item) => item.trim()).filter(Boolean))];
}
