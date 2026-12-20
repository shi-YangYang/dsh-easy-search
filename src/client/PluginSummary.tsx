import { createElement as h, Fragment, useEffect, useState } from "react";
import { ArrowUpRight, Search, Wrench } from "lucide-react";
import { Button } from "./beui/components/motion/button/base.js";
import { fetchState, type EasyState } from "./bridge.js";
import { copyFor, type UiLang } from "./copy.js";
import { CSS } from "./styles.js";
import { BEUI_CSS } from "./beui-css.js";

function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="es-summary-gradient" x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="0.55" stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="32" height="32" rx="10" fill="url(#es-summary-gradient)" />
      <circle cx="16.2" cy="16.2" r="6.8" stroke="white" strokeWidth="2.6" />
      <path d="M21.4 21.4L28.2 28.2" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M16.2 11.8L17.35 14.95L20.5 16.1L17.35 17.25L16.2 20.4L15.05 17.25L11.9 16.1L15.05 14.95L16.2 11.8Z" fill="white" />
    </svg>
  );
}

export function PluginSummary({ localeId, onOpen }: { localeId: string; onOpen: () => void }) {
  const [state, setState] = useState<EasyState | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetchState(controller.signal).then(setState).catch(() => {});
    return () => controller.abort();
  }, []);
  const lang: UiLang = String(localeId ?? navigator.language ?? "").toLowerCase().startsWith("en") ? "en" : "zh";
  const t: any = copyFor(lang);
  return (
    <div className="es-root es-root--embed">
      <style>{CSS + BEUI_CSS}</style>
      <div className="es-summary">
        <div className="es-summary-main">
          <span className="es-summary-mark"><BrandMark /></span>
          <div className="es-summary-copy">
            <h3 className="es-summary-title">{t.brand}</h3>
            <p className="es-summary-desc">{t.embed.summary}</p>
            {state ? (
              <div className="es-summary-chips">
                <span className={`es-chip${state.integration.searchIntegrated ? " is-on" : ""}`}>
                  <Search size={14} aria-hidden="true" />
                  {t.integration.search} · {state.integration.searchIntegrated ? t.integration.integrated : t.integration.native}
                </span>
                <span className={`es-chip${state.integration.fetchIntegrated ? " is-on" : ""}`}>
                  <Wrench size={14} aria-hidden="true" />
                  {t.integration.fetch} · {state.integration.fetchIntegrated ? t.integration.integrated : t.integration.native}
                </span>
              </div>
            ) : null}
          </div>
        </div>
        <Button variant="secondary" size="md" onClick={onOpen}>
          {t.embed.open}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
