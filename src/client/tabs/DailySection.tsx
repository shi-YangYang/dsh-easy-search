import { createElement as h, Fragment } from "react";
import { SelectField } from "../components.js";
import type { Settings } from "../bridge.js";

export function DailySection({ t, draft, patchDraft }: {
  t: any;
  draft: Settings;
  patchDraft: (patch: Partial<Settings>) => void;
}) {
  const d = t.daily;
  return (
    <div className="es-stack">
      <p className="es-section-lead">{d.desc}</p>
      <div className="es-grid es-grid--3">
        <SelectField
          label={d.safeSearch}
          value={draft.safeSearch}
          onChange={(value) => patchDraft({ safeSearch: value })}
          options={[
            { value: "off", label: d.safeOff },
            { value: "moderate", label: d.safeModerate },
            { value: "strict", label: d.safeStrict },
          ]}
        />
        <SelectField
          label={d.lang}
          value={draft.lang}
          onChange={(value) => patchDraft({ lang: value })}
          options={[
            { value: "zh", label: d.langZh },
            { value: "en", label: d.langEn },
            { value: "ja", label: d.langJa },
            { value: "de", label: d.langDe },
            { value: "fr", label: d.langFr },
            { value: "es", label: d.langEs },
            { value: "ru", label: d.langRu },
            { value: "ko", label: d.langKo },
          ]}
        />
        <SelectField
          label={d.uiLang}
          value={draft.uiLang}
          onChange={(value) => patchDraft({ uiLang: value })}
          options={[
            { value: "", label: d.uiAuto },
            { value: "zh", label: d.langZh },
            { value: "en", label: d.langEn },
          ]}
        />
      </div>
    </div>
  );
}
