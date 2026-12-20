import { createElement as h, Fragment } from "react";
import {
  CheckCircle2, Clock3, FileText, Globe2, History, Loader2, RefreshCw, Search, Sparkles,
} from "lucide-react";
import { Button, Card } from "../components.js";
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

const STRATEGY_ICONS = [Sparkles, RefreshCw, FileText, History];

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
  const enabledCount = draft.enabledEngines.length;
  const readyCount = readySourceCount(state, draft);
  const integrated = state.integration.fullyIntegrated;
  const noSources = enabledCount === 0;
  const ready = integrated && !noSources;

  return (
    <div className="es-tab-body">
      <section className={`es-hero${ready ? " is-ready" : " is-pending"}`} aria-labelledby="es-home-title">
        <div className="es-hero-top">
          <span className="es-hero-icon" aria-hidden="true">
            {ready ? <CheckCircle2 size={26} /> : <Sparkles size={26} />}
          </span>
          <div className="es-hero-copy">
            <h2 id="es-home-title" className="es-hero-title">
              {noSources ? home.noSourcesTitle : ready ? home.readyTitle : home.almostTitle}
            </h2>
            <p className="es-hero-desc">
              {noSources ? home.noSourcesDesc : ready ? home.readyDesc : home.almostDesc}
            </p>
          </div>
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
            <Globe2 size={17} aria-hidden="true" />
            {home.status.sources(readyCount)}
          </span>
          <span className="es-status-item">
            {integrated ? <CheckCircle2 size={17} aria-hidden="true" /> : <Clock3 size={17} aria-hidden="true" />}
            {integrated ? home.status.connected : home.status.pending}
          </span>
          <span className="es-status-item">
            <Sparkles size={17} aria-hidden="true" />
            {home.status.free}
          </span>
        </div>
      </section>

      <Card title={home.strategyTitle} desc={home.strategyDesc}>
        <ul className="es-strategy-list">
          {home.strategies.map((item: { title: string; desc: string }, index: number) => {
            const Icon = STRATEGY_ICONS[index] ?? Sparkles;
            return (
              <li key={item.title} className="es-strategy-item">
                <span className="es-strategy-icon" aria-hidden="true"><Icon size={20} /></span>
                <span className="es-strategy-copy">
                  <span className="es-strategy-title">{item.title}</span>
                  <span className="es-strategy-desc">{item.desc}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="es-home-foot">
          <span className="es-home-note">{home.footnote}</span>
        </div>
      </Card>
    </div>
  );
}
