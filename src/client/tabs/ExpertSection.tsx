import { createElement as h, Fragment } from "react";
import { Gauge, Languages, Network } from "lucide-react";
import {
  ListInput, NumberInput, Section, SelectField, TextInput,
} from "../components.js";
import type { EasyState, Settings } from "../bridge.js";

interface Props {
  t: any;
  state: EasyState;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
}

export function ExpertSection({ t, state, draft, patchDraft }: Props) {
  const e = t.expert;
  const disabled = !state.writable;
  const marketOptions = [
    { value: "", label: e.marketAuto },
    ...["zh-CN", "zh-TW", "en-US", "en-GB", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES", "ru-RU"]
      .map((value) => ({ value, label: value })),
  ];
  const promptOptions = [
    { value: "en", label: e.promptEn },
    { value: "zh", label: e.promptZh },
  ];

  return (
    <div className="es-stack">
      <p className="es-section-lead">{e.desc}</p>

      <Section title={e.performanceTitle} icon={<Gauge size={19} />}>
        <p className="es-section-lead">{e.performanceDesc}</p>
        <div className="es-grid es-grid--2">
          <NumberInput
            label={e.maxEngines}
            hint={e.maxEnginesHint}
            value={draft.multiMaxEngines}
            onChange={(value) => patchDraft({ multiMaxEngines: value })}
            min={1}
            max={18}
            disabled={disabled}
          />
          <NumberInput
            label={e.minSources}
            hint={e.minSourcesHint}
            value={draft.multiMinSources}
            onChange={(value) => patchDraft({ multiMinSources: value })}
            min={1}
            max={10}
            disabled={disabled}
          />
          <NumberInput
            label={e.maxResults}
            hint={e.maxResultsHint}
            value={draft.multiMaxResults}
            onChange={(value) => patchDraft({ multiMaxResults: value })}
            min={1}
            max={100}
            disabled={disabled}
          />
          <NumberInput
            label={e.budgetMs}
            hint={e.budgetMsHint}
            value={draft.searchBudgetMs}
            onChange={(value) => patchDraft({ searchBudgetMs: value })}
            min={1000}
            max={120000}
            disabled={disabled}
          />
          <NumberInput
            label={e.cacheTtl}
            hint={e.cacheTtlHint}
            value={draft.cacheTtl}
            onChange={(value) => patchDraft({ cacheTtl: value })}
            min={0}
            max={60}
            disabled={disabled}
          />
        </div>
      </Section>

      <Section title={e.networkTitle} icon={<Network size={19} />}>
        <p className="es-section-lead">{e.networkDesc}</p>
        <div className="es-grid es-grid--2">
          <ListInput
            label={e.searxng}
            hint={e.instancesHint}
            value={draft.searxngInstances ?? []}
            onChange={(value) => patchDraft({ searxngInstances: value })}
            placeholder="https://searx.example"
            disabled={disabled}
          />
          <ListInput
            label={e.degoog}
            hint={e.instancesHint}
            value={draft.degoogInstances ?? []}
            onChange={(value) => patchDraft({ degoogInstances: value })}
            placeholder="https://degoog.example"
            disabled={disabled}
          />
          <ListInput
            label={e.blocked}
            hint={e.blockedHint}
            value={draft.blockedDomains ?? []}
            onChange={(value) => patchDraft({ blockedDomains: value })}
            placeholder="spam.example, contentfarm.example"
            disabled={disabled}
          />
          <TextInput
            label={e.proxy}
            value={draft.searchProxy}
            onChange={(value) => patchDraft({ searchProxy: value.trim() })}
            placeholder={e.proxyPlaceholder}
            spellCheck={false}
            autoComplete="off"
            disabled={disabled}
          />
          <TextInput
            label={e.browserPath}
            value={draft.browserPath}
            onChange={(value) => patchDraft({ browserPath: value.trim() })}
            placeholder={e.browserPathPlaceholder}
            spellCheck={false}
            autoComplete="off"
            disabled={disabled}
          />
        </div>
      </Section>

      <Section title={e.regionalTitle} icon={<Languages size={19} />}>
        <p className="es-section-lead">{e.regionalDesc}</p>
        <div className="es-grid es-grid--2">
          <SelectField
            label={e.bingMarket}
            value={draft.bingMarket}
            onChange={(value) => patchDraft({ bingMarket: value })}
            options={marketOptions}
            disabled={disabled}
          />
          <SelectField
            label={e.promptLanguage}
            value={draft.promptLanguage}
            onChange={(value) => patchDraft({ promptLanguage: value })}
            options={promptOptions}
            disabled={disabled}
          />
        </div>
      </Section>
    </div>
  );
}
