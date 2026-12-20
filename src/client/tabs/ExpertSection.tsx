import { createElement as h, Fragment } from "react";
import {
  ListInput, NumberInput, SelectField, TextInput,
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
      <div className="es-grid es-grid--2">
        <NumberInput
          label={e.maxEngines}
          value={draft.multiMaxEngines}
          onChange={(value) => patchDraft({ multiMaxEngines: value })}
          min={1}
          max={18}
          disabled={disabled}
        />
        <NumberInput
          label={e.minSources}
          value={draft.multiMinSources}
          onChange={(value) => patchDraft({ multiMinSources: value })}
          min={1}
          max={10}
          disabled={disabled}
        />
        <NumberInput
          label={e.maxResults}
          value={draft.multiMaxResults}
          onChange={(value) => patchDraft({ multiMaxResults: value })}
          min={1}
          max={100}
          disabled={disabled}
        />
        <NumberInput
          label={e.budgetMs}
          value={draft.searchBudgetMs}
          onChange={(value) => patchDraft({ searchBudgetMs: value })}
          min={1000}
          max={120000}
          disabled={disabled}
        />
        <NumberInput
          label={e.cacheTtl}
          value={draft.cacheTtl}
          onChange={(value) => patchDraft({ cacheTtl: value })}
          min={0}
          max={60}
          disabled={disabled}
        />
      </div>

      <div className="es-grid es-grid--2">
        <ListInput
          label={e.searxng}
          value={draft.searxngInstances ?? []}
          onChange={(value) => patchDraft({ searxngInstances: value })}
          placeholder="https://searx.example"
          disabled={disabled}
        />
        <ListInput
          label={e.degoog}
          value={draft.degoogInstances ?? []}
          onChange={(value) => patchDraft({ degoogInstances: value })}
          placeholder="https://degoog.example"
          disabled={disabled}
        />
        <ListInput
          label={e.blocked}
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
    </div>
  );
}
