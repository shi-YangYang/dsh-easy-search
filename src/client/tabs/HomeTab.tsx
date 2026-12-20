import { createElement as h, Fragment } from "react";
import { CheckCircle2, Clock3, Globe2, Loader2, Search, Sparkles } from "lucide-react";
import { Button } from "../components.js";
import type { EasyState, Settings } from "../bridge.js";

interface Props {
  t: any;
  state: EasyState;
  draft: Settings;
  providerBusy: boolean;
  quickTesting: boolean;
  onConnect: () => void;
  onTest: () => void;
  onOpenAdvanced: () => void;
}

function readySourceCount(state: EasyState, draft: Settings): number {
  return state.engines.filter((engine) => {
    if (!draft.enabledEngines.includes(engine.id)) return false;
    if (engine.id === "searxng" && (draft.searxngInstances ?? []).length === 0) return false;
    if (engine.id === "degoog" && (draft.degoogInstances ?? []).length === 0) return false;
    return true;
  }).length;
}

export function HomeTab({
  t, state, draft, providerBusy, quickTesting, onConnect, onTest, onOpenAdvanced,
}: Props) {
  const home = t.home;
  const readyCount = readySourceCount(state, draft);
  const integrated = state.integration.fullyIntegrated;
  const noSources = readyCount === 0;
  const ready = integrated && !noSources;

  return (
    <div className="es-tab-body">
      <section className={`es-hero${ready ? " is-ready" : " is-pending"}`} aria-labelledby="es-home-title">
        <div className="es-hero-top">
          <span className="es-hero-icon" aria-hidden="true">
            {ready ? <CheckCircle2 size={24} /> : <Sparkles size={24} />}
          </span>
          <h2 id="es-home-title" className="es-hero-title">
            {noSources ? home.noSourcesTitle : ready ? home.readyTitle : home.almostTitle}
          </h2>
        </div>
        <div className="es-hero-actions">
          {noSources ? (
            <Button variant="primary" size="lg" onClick={onOpenAdvanced}>
              {home.goAdvanced}
            </Button>
          ) : (
            <>
              {!integrated ? (
                <Button variant="primary" size="lg" disabled={providerBusy} onClick={onConnect}>
                  {providerBusy ? <Loader2 size={18} className="es-spin" aria-hidden="true" /> : <Sparkles size={18} aria-hidden="true" />}
                  {providerBusy ? home.connecting : home.connect}
                </Button>
              ) : null}
              <Button
                variant={integrated ? "primary" : "outline"}
                size="lg"
                disabled={quickTesting}
                onClick={onTest}
              >
                {quickTesting ? <Loader2 size={18} className="es-spin" aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
                {quickTesting ? home.testing : home.test}
              </Button>
            </>
          )}
        </div>
        <div className="es-hero-status" role="status" aria-live="polite">
          <span className="es-status-item">
            <Globe2 size={16} aria-hidden="true" />
            {home.status.sources(readyCount)}
          </span>
          <span className="es-status-item">
            {integrated ? <CheckCircle2 size={16} aria-hidden="true" /> : <Clock3 size={16} aria-hidden="true" />}
            {integrated ? home.status.connected : home.status.pending}
          </span>
        </div>
      </section>
    </div>
  );
}
