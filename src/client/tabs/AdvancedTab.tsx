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
  testSummary: { ok: number; tested: number } | null;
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

export function AdvancedTab({
  lang, t, state, draft, patchDraft, tests, testing, testSummary, onTest,
  providerBusy, onProvider, clearing, onClearCache, saving, resetArmed, onReset, onCancelReset,
}: Props) {
  return (
    <div className="es-tab-body">
      <div className="es-sections">
        <Section title={t.sections.strategy} icon={<SlidersHorizontal size={20} />}>
          <StrategySection
            lang={lang}
            t={t}
            draft={draft}
            patchDraft={patchDraft}
            engines={state.engines}
          />
        </Section>

        <Section title={t.sections.sources} icon={<Globe2 size={20} />}>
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

        <Section title={t.sections.tools} icon={<Wrench size={20} />}>
          <ToolsSection
            t={t}
            state={state}
            draft={draft}
            patchDraft={patchDraft}
            providerBusy={providerBusy}
            onProvider={onProvider}
          />
        </Section>

        <Section title={t.sections.daily} icon={<Languages size={20} />}>
          <DailySection t={t} draft={draft} patchDraft={patchDraft} />
        </Section>

        <Section title={t.sections.web} icon={<FileText size={20} />}>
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

      <div className="es-reset-panel" role="group" aria-label={t.advanced.resetTitle}>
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
    </div>
  );
}
