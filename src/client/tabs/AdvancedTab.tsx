import { createElement as h, Fragment } from "react";
import {
  FileText, Globe2, Languages, RefreshCw, Settings2, SlidersHorizontal, Wrench,
} from "lucide-react";
import { Button, Section } from "../components.js";
import { StrategySection } from "./StrategySection.js";
import { SourcesSection } from "./SourcesSection.js";
import { ToolsSection } from "./ToolsSection.js";
import { DailySection } from "./DailySection.js";
import { WebSection } from "./WebSection.js";
import { ExpertSection } from "./ExpertSection.js";
import type { EasyState, Settings, TestResult } from "../bridge.js";
import type { UiLang } from "../copy.js";

interface Props {
  lang: UiLang;
  t: any;
  state: EasyState;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
  tests: Record<string, TestResult | "pending">;
  testing: boolean;
  testSummary: string;
  onTest: (engines: string[]) => void;
  providerBusy: boolean;
  onProvider: (kind: "search" | "fetch", action: "easy-search" | "native") => void;
  clearing: boolean;
  onClearCache: () => void;
  saving: boolean;
  resetArmed: boolean;
  onReset: () => void;
  onCancelReset: () => void;
}

function strategySummary(t: any, provider: string): string {
  if (provider === "auto") return t.strategy.auto;
  if (provider === "multi") return t.strategy.multi;
  return t.strategy.single;
}

function safeSummary(t: any, value: string): string {
  if (value === "moderate") return t.daily.safeModerate;
  if (value === "strict") return t.daily.safeStrict;
  return t.daily.safeOff;
}

export function AdvancedTab({
  lang, t, state, draft, patchDraft, tests, testing, testSummary, onTest,
  providerBusy, onProvider, clearing, onClearCache, saving, resetArmed, onReset, onCancelReset,
}: Props) {
  const enabledTools = state.tools.filter(({ id }) => !draft.disabledTools.includes(id)).length;
  const toolSummary = `${t.tools.enabledCount(enabledTools, state.tools.length)}${state.integration.fullyIntegrated ? ` · ${t.integration.integrated}` : ""}`;
  const webSummary = `${draft.browserFetch ? t.web.browserFetch : t.integration.native} · ${draft.cache ? t.web.cacheEnable : t.daily.safeOff}`;
  const dailySummary = `${safeSummary(t, draft.safeSearch)} · ${draft.uiLang === "en" ? t.daily.langEn : draft.uiLang === "zh" ? t.daily.langZh : t.daily.uiAuto}`;

  return (
    <div className="es-tab-body">
      <p className="es-tab-lead">{t.advanced.desc}</p>
      <div className="es-sections">
        <Section
          title={t.sections.strategy}
          summary={strategySummary(t, draft.provider)}
          icon={<SlidersHorizontal size={20} />}
        >
          <StrategySection
            lang={lang}
            t={t}
            draft={draft}
            patchDraft={patchDraft}
            engines={state.engines}
          />
        </Section>

        <Section
          title={t.sections.sources}
          summary={t.sources.enabledCount(draft.enabledEngines.length, state.engines.length)}
          icon={<Globe2 size={20} />}
        >
          <SourcesSection
            lang={lang}
            t={t}
            state={state}
            draft={draft}
            patchDraft={patchDraft}
            tests={tests}
            testing={testing}
            testSummary={testSummary}
            onTest={onTest}
          />
        </Section>

        <Section title={t.sections.tools} summary={toolSummary} icon={<Wrench size={20} />}>
          <ToolsSection
            lang={lang}
            t={t}
            state={state}
            draft={draft}
            patchDraft={patchDraft}
            providerBusy={providerBusy}
            onProvider={onProvider}
          />
        </Section>

        <Section title={t.sections.daily} summary={dailySummary} icon={<Languages size={20} />}>
          <DailySection t={t} draft={draft} patchDraft={patchDraft} />
        </Section>

        <Section title={t.sections.web} summary={webSummary} icon={<FileText size={20} />}>
          <WebSection
            t={t}
            state={state}
            draft={draft}
            patchDraft={patchDraft}
            clearing={clearing}
            onClearCache={onClearCache}
          />
        </Section>

        <Section title={t.sections.expert} icon={<Settings2 size={20} />}>
          <ExpertSection t={t} state={state} draft={draft} patchDraft={patchDraft} />
        </Section>
      </div>

      <section className="es-panel es-reset-panel" aria-labelledby="es-reset-title">
        <div className="es-reset-copy">
          <h3 id="es-reset-title" className="es-reset-title">{t.advanced.resetTitle}</h3>
          <p className="es-reset-desc">{t.advanced.resetDesc}</p>
        </div>
        <div className="es-reset-actions">
          {resetArmed ? (
            <>
              <Button variant="outline" size="md" disabled={saving} onClick={onCancelReset}>
                {t.advanced.resetCancel}
              </Button>
              <Button variant="primary" size="md" disabled={saving} onClick={onReset}>
                {t.advanced.resetConfirm}
              </Button>
            </>
          ) : (
            <Button variant="outline" size="md" disabled={saving || !state.writable} onClick={onReset}>
              <RefreshCw size={16} aria-hidden="true" />
              {t.advanced.resetButton}
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
