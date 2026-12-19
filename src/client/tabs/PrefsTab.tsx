import { createElement as h } from "react";
import { Database, Loader2, Network, Search, Settings2, Trash2 } from "lucide-react";
import { Button } from "../beui/components/motion/button/base.js";
import {
  Card, Field, NumberField, SettingSelect, Toggle, asList,
} from "../components.js";
import type { EasyState, Settings } from "../bridge.js";
import type { UiLang } from "../copy.js";

interface Props {
  lang: UiLang;
  t: any;
  state: EasyState;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
  clearing: boolean;
  onClearCache: () => void;
}

export function PrefsTab({
  lang, t, state, draft, patchDraft, clearing, onClearCache,
}: Props) {
  const p = t.prefs;
  const disabled = !state.writable;

  const safeOptions = [
    { value: "off", label: p.safeOff },
    { value: "moderate", label: p.safeModerate },
    { value: "strict", label: p.safeStrict },
  ];
  const marketOptions = [
    { value: "", label: p.marketAuto },
    ...["zh-CN", "zh-TW", "en-US", "en-GB", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES", "ru-RU"]
      .map((value) => ({ value, label: value })),
  ];
  const langOptions = [
    { value: "zh", label: p.langZh },
    { value: "en", label: p.langEn },
    { value: "ja", label: p.langJa },
    { value: "de", label: p.langDe },
    { value: "fr", label: p.langFr },
    { value: "es", label: p.langEs },
    { value: "ru", label: p.langRu },
    { value: "ko", label: p.langKo },
  ];
  const uiOptions = [
    { value: "", label: p.uiAuto },
    { value: "zh", label: p.langZh },
    { value: "en", label: p.langEn },
  ];
  const promptOptions = [
    { value: "en", label: p.promptEn },
    { value: "zh", label: p.promptZh },
  ];
  const parallelOptions = [
    { value: "off", label: p.parallelOff },
    { value: "keyless", label: p.parallelKeyless },
  ];
  const extractOptions = [
    { value: "off", label: p.extractOff },
    { value: "simple", label: p.extractSimple },
  ];

  return (
    <div className="es-tab-body">
      <Card title={p.searchTitle} desc={p.searchDesc}>
        <div className="es-form-grid">
          <Field label={p.safeSearch}>
            <SettingSelect
              value={draft.safeSearch}
              onChange={(value) => patchDraft({ safeSearch: value })}
              options={safeOptions}
              ariaLabel={p.safeSearch}
              disabled={disabled}
            />
          </Field>
          <Field label={p.bingMarket}>
            <SettingSelect
              value={draft.bingMarket}
              onChange={(value) => patchDraft({ bingMarket: value })}
              options={marketOptions}
              ariaLabel={p.bingMarket}
              disabled={disabled}
            />
          </Field>
          <Field label={p.lang}>
            <SettingSelect
              value={draft.lang}
              onChange={(value) => patchDraft({ lang: value })}
              options={langOptions}
              ariaLabel={p.lang}
              disabled={disabled}
            />
          </Field>
          <Field label={p.uiLang}>
            <SettingSelect
              value={draft.uiLang}
              onChange={(value) => patchDraft({ uiLang: value })}
              options={uiOptions}
              ariaLabel={p.uiLang}
              disabled={disabled}
            />
          </Field>
          <Field label={p.promptLanguage}>
            <SettingSelect
              value={draft.promptLanguage}
              onChange={(value) => patchDraft({ promptLanguage: value })}
              options={promptOptions}
              ariaLabel={p.promptLanguage}
              disabled={disabled}
            />
          </Field>
        </div>
      </Card>

      <Card title={p.limitsTitle}>
        <div className="es-form-grid es-form-grid--four">
          <Field label={p.maxEngines} hint={p.maxEnginesHint}>
            <NumberField
              value={draft.multiMaxEngines}
              onChange={(value) => patchDraft({ multiMaxEngines: value })}
              min={1}
              max={18}
              ariaLabel={p.maxEngines}
              disabled={disabled}
            />
          </Field>
          <Field label={p.minSources} hint={p.minSourcesHint}>
            <NumberField
              value={draft.multiMinSources}
              onChange={(value) => patchDraft({ multiMinSources: value })}
              min={1}
              max={10}
              ariaLabel={p.minSources}
              disabled={disabled}
            />
          </Field>
          <Field label={p.maxResults} hint={p.maxResultsHint}>
            <NumberField
              value={draft.multiMaxResults}
              onChange={(value) => patchDraft({ multiMaxResults: value })}
              min={1}
              max={100}
              ariaLabel={p.maxResults}
              disabled={disabled}
            />
          </Field>
          <Field label={p.budgetMs} hint={p.budgetMsHint}>
            <NumberField
              value={draft.searchBudgetMs}
              onChange={(value) => patchDraft({ searchBudgetMs: value })}
              min={1000}
              max={120000}
              ariaLabel={p.budgetMs}
              disabled={disabled}
            />
          </Field>
        </div>
      </Card>

      <Card title={p.cacheTitle}>
        <div className="es-option-row es-option-row--flush">
          <span className="es-option-icon" aria-hidden="true"><Database size={18} /></span>
          <div className="es-option-main">
            <span className="es-option-title">{p.cacheEnable}</span>
            <p className="es-option-desc">{p.cacheSize(state.cacheSize)}</p>
          </div>
          <Toggle
            checked={draft.cache}
            onChange={(value) => patchDraft({ cache: value })}
            label={p.cacheEnable}
            disabled={disabled}
          />
        </div>
        <div className="es-cache-row">
          <Field label={p.cacheTtl}>
            <NumberField
              value={draft.cacheTtl}
              onChange={(value) => patchDraft({ cacheTtl: value })}
              min={0}
              max={60}
              ariaLabel={p.cacheTtl}
              disabled={disabled || !draft.cache}
            />
          </Field>
          <Button
            variant="outline"
            size="sm"
            disabled={clearing || state.cacheSize === 0}
            onClick={onClearCache}
          >
            {clearing ? <Loader2 size={13} className="es-spin" aria-hidden="true" /> : <Trash2 size={13} aria-hidden="true" />}
            {p.clearCache}
          </Button>
        </div>
      </Card>

      <Card title={p.instancesTitle}>
        <div className="es-form-grid">
          <Field label={p.searxng} hint={p.instancesHint}>
            <textarea
              className="es-textarea"
              rows={3}
              spellCheck={false}
              placeholder="https://searx.example"
              value={(draft.searxngInstances ?? []).join("\n")}
              aria-label={p.searxng}
              disabled={disabled}
              onChange={(event) => patchDraft({ searxngInstances: asList(event.target.value) })}
            />
          </Field>
          <Field label={p.degoog} hint={p.instancesHint}>
            <textarea
              className="es-textarea"
              rows={3}
              spellCheck={false}
              placeholder="https://degoog.example"
              value={(draft.degoogInstances ?? []).join("\n")}
              aria-label={p.degoog}
              disabled={disabled}
              onChange={(event) => patchDraft({ degoogInstances: asList(event.target.value) })}
            />
          </Field>
        </div>
        <div className="es-form-grid">
          <Field label={p.blocked} hint={p.blockedHint}>
            <textarea
              className="es-textarea"
              rows={3}
              spellCheck={false}
              placeholder="spam.example\ncontentfarm.example"
              value={(draft.blockedDomains ?? []).join("\n")}
              aria-label={p.blocked}
              disabled={disabled}
              onChange={(event) => patchDraft({ blockedDomains: asList(event.target.value.toLowerCase()) })}
            />
          </Field>
          <div className="es-field-stack">
            <Field label={p.proxy}>
              <input
                className="es-input"
                type="text"
                spellCheck={false}
                placeholder={p.proxyPlaceholder}
                value={draft.searchProxy}
                aria-label={p.proxy}
                disabled={disabled}
                onChange={(event) => patchDraft({ searchProxy: event.target.value.trim() })}
              />
            </Field>
            <Field label={p.browserPath}>
              <input
                className="es-input"
                type="text"
                spellCheck={false}
                placeholder={p.browserPathPlaceholder}
                value={draft.browserPath}
                aria-label={p.browserPath}
                disabled={disabled}
                onChange={(event) => patchDraft({ browserPath: event.target.value.trim() })}
              />
            </Field>
          </div>
        </div>

        <div className="es-pref-options">
          <div className="es-option-row es-option-row--flush">
            <span className="es-option-icon" aria-hidden="true"><Network size={18} /></span>
            <div className="es-option-main">
              <span className="es-option-title">{p.browserFetch}</span>
              <p className="es-option-desc">{p.browserFetchDesc}</p>
            </div>
            <Toggle
              checked={draft.browserFetch}
              onChange={(value) => patchDraft({ browserFetch: value })}
              label={p.browserFetch}
              disabled={disabled}
            />
          </div>
          <div className="es-option-row es-option-row--flush">
            <span className="es-option-icon" aria-hidden="true"><Search size={18} /></span>
            <div className="es-option-main">
              <span className="es-option-title">{p.parallelFetch}</span>
              <p className="es-option-desc">{p.parallelFetchDesc}</p>
            </div>
            <div className="es-inline-select">
              <SettingSelect
                value={draft.parallelFetch}
                onChange={(value) => patchDraft({ parallelFetch: value })}
                options={parallelOptions}
                ariaLabel={p.parallelFetch}
                disabled={disabled}
              />
            </div>
          </div>
          <div className="es-option-row es-option-row--flush">
            <span className="es-option-icon" aria-hidden="true"><Settings2 size={18} /></span>
            <div className="es-option-main">
              <span className="es-option-title">{p.extract}</span>
              <p className="es-option-desc">{p.extractSimple}</p>
            </div>
            <div className="es-inline-select">
              <SettingSelect
                value={draft.extract}
                onChange={(value) => patchDraft({ extract: value })}
                options={extractOptions}
                ariaLabel={p.extract}
                disabled={disabled}
              />
            </div>
          </div>
        </div>
      </Card>

      <p className="es-footer-note">{p.footerNote}</p>
    </div>
  );
}
