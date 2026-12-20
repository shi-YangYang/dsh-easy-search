/**
 * Project UI layer. Interactive controls are thin wrappers around BeUI
 * (Button, Input, Select, Tabs) and Radix UI primitives (Switch, RadioGroup,
 * Collapsible), so sizing, focus rings, keyboard behavior and animation come
 * from the libraries instead of hand-written controls.
 */
import {
  createElement as h, Fragment, useEffect, useRef, useState, type ReactNode,
} from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { Check, ChevronDown, Minus, X } from "lucide-react";
import { Button } from "./beui/components/motion/button/base.js";
import { Input } from "./beui/components/motion/input.js";
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from "./beui/components/motion/select.js";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./beui/components/motion/tabs.js";

export { Button, Input, Tabs, TabsList, TabsTrigger, TabsContent };

export type MessageKind = "success" | "error" | "info";

export function Message({
  kind, text, onClose, closeLabel = "关闭",
}: {
  kind: MessageKind;
  text: string;
  onClose?: () => void;
  closeLabel?: string;
}) {
  if (!text) return null;
  const Icon = kind === "success" ? Check : kind === "error" ? X : Minus;
  return (
    <div className={`es-message es-message--${kind}`} role={kind === "error" ? "alert" : "status"}>
      <span className="es-message-icon" aria-hidden="true"><Icon size={18} strokeWidth={2.4} /></span>
      <span className="es-message-text">{text}</span>
      {onClose ? (
        <Button
          variant="ghost"
          size="icon"
          className="es-message-close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <X size={16} aria-hidden="true" />
        </Button>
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
  children?: ReactNode;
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
  children, tone = "neutral", icon,
}: {
  children: ReactNode;
  tone?: "neutral" | "brand" | "success" | "warn" | "error";
  icon?: ReactNode;
}) {
  return (
    <span className={`es-badge es-badge--${tone}`}>
      {icon ? <span className="es-badge-icon" aria-hidden="true">{icon}</span> : null}
      {children}
    </span>
  );
}

/** Radix Switch; size, thumb, state and keyboard behavior are library-owned. */
export function Switch({
  checked, onCheckedChange, label, disabled = false,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <SwitchPrimitive.Root
      className="es-switch"
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={label}
    >
      <SwitchPrimitive.Thumb className="es-switch-thumb" />
    </SwitchPrimitive.Root>
  );
}

/** Radix RadioGroup styled as cards. */
export function RadioCards({
  value, onValueChange, options, ariaLabel,
}: {
  value: string;
  onValueChange: (next: string) => void;
  options: { value: string; title: string; desc: string; icon: ReactNode }[];
  ariaLabel: string;
}) {
  return (
    <RadioGroupPrimitive.Root
      className="es-choice-grid"
      value={value}
      onValueChange={onValueChange}
      aria-label={ariaLabel}
    >
      {options.map((option) => (
        <RadioGroupPrimitive.Item key={option.value} value={option.value} className="es-choice">
          <span className="es-choice-icon" aria-hidden="true">{option.icon}</span>
          <span className="es-choice-copy">
            <span className="es-choice-title">{option.title}</span>
            <span className="es-choice-desc">{option.desc}</span>
          </span>
          <RadioGroupPrimitive.Indicator className="es-choice-indicator" aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}

/** Radix Collapsible with a BeUI Button trigger. */
export function Section({
  title, summary, icon, defaultOpen = false, children,
}: {
  title: string;
  summary?: string;
  icon?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <CollapsiblePrimitive.Root defaultOpen={defaultOpen} className="es-section">
      <CollapsiblePrimitive.Trigger asChild>
        <Button variant="ghost" size="md" className="es-section-trigger">
          {icon ? <span className="es-section-icon" aria-hidden="true">{icon}</span> : null}
          <span className="es-section-heading">
            <span className="es-section-title">{title}</span>
            {summary ? <span className="es-section-summary">{summary}</span> : null}
          </span>
          <ChevronDown size={18} className="es-section-chevron" aria-hidden="true" />
        </Button>
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Content className="es-section-content">
        <div className="es-section-inner">{children}</div>
      </CollapsiblePrimitive.Content>
    </CollapsiblePrimitive.Root>
  );
}

/** BeUI Input, fixed library size; label and hint share the same Field shell. */
export function TextInput({
  label, hint, value, onChange, placeholder, disabled = false, type = "text",
  inputMode, min, max, step, spellCheck = false, autoComplete = "off",
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  type?: string;
  inputMode?: "text" | "numeric" | "decimal" | "url";
  min?: number;
  max?: number;
  step?: number;
  spellCheck?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="es-field">
      <Input
        label={label}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        type={type}
        inputMode={inputMode}
        min={min}
        max={max}
        step={step}
        spellCheck={spellCheck}
        autoComplete={autoComplete}
        classNames={{ label: "es-input-label", input: "es-input-control" }}
      />
      {hint ? <p className="es-hint">{hint}</p> : null}
    </div>
  );
}

/** Numeric BeUI Input; value conversion stays in the project wrapper. */
export function NumberInput({
  label, hint, value, onChange, min, max, disabled = false,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  disabled?: boolean;
}) {
  const shown = Number.isFinite(Number(value)) ? String(value) : "";
  return (
    <TextInput
      label={label}
      hint={hint}
      value={shown}
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
      step={1}
      disabled={disabled}
      onChange={(next) => {
        const parsed = Number(next);
        onChange(Number.isFinite(parsed) ? parsed : min);
      }}
    />
  );
}

/** Comma/newline list input with a single-line BeUI Input and local draft text. */
export function ListInput({
  label, hint, value, onChange, placeholder, disabled = false,
}: {
  label: string;
  hint?: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}) {
  const [text, setText] = useState(value.join(", "));
  const lastValue = useRef(JSON.stringify(value));
  useEffect(() => {
    const serialized = JSON.stringify(value);
    if (serialized !== lastValue.current) {
      lastValue.current = serialized;
      setText(value.join(", "));
    }
  }, [value]);
  return (
    <TextInput
      label={label}
      hint={hint}
      value={text}
      placeholder={placeholder}
      disabled={disabled}
      spellCheck={false}
      onChange={(raw) => {
        setText(raw);
        const list = asList(raw);
        lastValue.current = JSON.stringify(list);
        onChange(list);
      }}
    />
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

export function SelectField({
  label, hint, value, onChange, options, disabled = false,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
}) {
  return (
    <div className="es-field">
      <span className="es-field-label">{label}</span>
      <SettingSelect
        value={value}
        onChange={onChange}
        options={options}
        ariaLabel={label}
        disabled={disabled}
      />
      {hint ? <p className="es-hint">{hint}</p> : null}
    </div>
  );
}

export function asList(value: string): string[] {
  return [...new Set(value.split(/\r?\n|,\s*/).map((item) => item.trim()).filter(Boolean))];
}
