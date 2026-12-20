/** Browser plugin: sidebar entry, main panel, plugin-manager cards and slash commands. */
import { createElement as h, Fragment } from "react";
import { EasySearchApp } from "./App.js";
import { PluginSummary } from "./PluginSummary.js";
import { fetchState, saveSettings } from "./bridge.js";
import { copyFor, type UiLang } from "./copy.js";

const PANEL_ID = "dsh-easy-search";
const NS = "easy-search";

interface ClientContextLike {
  slots: any;
  locale?: any;
  get?: (name: string) => any;
  inject?: (deps: string[], callback: (ctx: any) => void) => void;
  effect?: (callback: () => any, label?: string) => void;
}

function localeIdOf(ctx: ClientContextLike): string {
  try {
    const snapshot = ctx.locale?.getSnapshot?.();
    const id = snapshot?.id ?? snapshot?.locale ?? snapshot?.language;
    if (typeof id === "string" && id) return id;
  } catch {}
  try {
    const locale = ctx.get?.("locale");
    const id = locale?.getSnapshot?.()?.id;
    if (typeof id === "string" && id) return id;
  } catch {}
  return typeof navigator !== "undefined" ? navigator.language : "zh-CN";
}

function panelLabel(localeId: string): string {
  const lang: UiLang = String(localeId).toLowerCase().startsWith("zh") ? "zh" : "en";
  return lang === "zh" ? "小洋 Easy Search" : "Easy Search";
}

function PanelGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.6" cy="10.6" r="6.1" stroke="currentColor" strokeWidth="1.9" />
      <path d="M15.3 15.3L20.2 20.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M10.6 7.6L11.45 9.75L13.6 10.6L11.45 11.45L10.6 13.6L9.75 11.45L7.6 10.6L9.75 9.75L10.6 7.6Z" fill="currentColor" />
    </svg>
  );
}

function PanelIcon(props: any = {}) {
  const size = typeof props === "number" ? props : (props?.size ?? 18);
  return <PanelGlyph size={size} />;
}

export default function createPlugin() {
  return {
    inject: ["slots", "commandUi", "locale"],
    apply(ctx: ClientContextLike) {
      const getLocaleId = () => localeIdOf(ctx);
      const openPanel = () => {
        try {
          ctx.get?.("layout")?.selectPanel?.(PANEL_ID);
        } catch {}
      };

      const Page = () => <EasySearchApp localeId={getLocaleId()} />;
      const Summary = () => <PluginSummary localeId={getLocaleId()} onOpen={openPanel} />;
      const CardSlot = (slotProps: any) => {
        if (slotProps?.view === "summary") return <Summary />;
        return <Page />;
      };

      ctx.slots.inject("sidebar.panellist", () => ctx.slots.register(
        {
          name: "sidebar.panellist",
          id: PANEL_ID,
          order: 30,
          label: () => panelLabel(getLocaleId()),
        },
        PanelIcon,
      ));

      ctx.slots.inject("main", () => ctx.slots.register(
        { name: "main", key: PANEL_ID },
        Page,
      ));

      ctx.slots.inject("plugins.row.config", () => ctx.slots.register(
        { name: "plugins.row.config", key: `${PANEL_ID}#${NS}` },
        CardSlot,
      ));
      ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register(
        { name: "plugins.bundle.config", key: PANEL_ID },
        CardSlot,
      ));

      ctx.inject?.(["commandUi"], (sctx: any) => {
        const command = sctx.get?.("commandUi") ?? sctx.commandUi;
        if (!command || typeof command.register !== "function") return;
        sctx.effect?.(() => {
          const disposeOpen = command.register({
            name: "easy-search",
            description: () => {
              const lang: UiLang = getLocaleId().toLowerCase().startsWith("zh") ? "zh" : "en";
              return lang === "zh" ? "打开 Easy Search 控制面板" : "Open Easy Search control panel";
            },
            available: () => true,
            ui: { kind: "action", run: openPanel },
          });
          const disposeEngine = command.register({
            name: "easy-search-engine",
            description: () => {
              const lang: UiLang = getLocaleId().toLowerCase().startsWith("zh") ? "zh" : "en";
              return lang === "zh" ? "快速选择搜索方式" : "Quickly choose a search approach";
            },
            available: () => true,
            ui: {
              kind: "popupSelect",
              options: async () => {
                const state = await fetchState();
                const lang: UiLang = getLocaleId().toLowerCase().startsWith("zh") ? "zh" : "en";
                const copy: any = copyFor(lang);
                const current = state.settings.provider;
                const engineById = new Map(state.engines.map((engine) => [engine.id, engine]));
                const base = [
                  { id: "auto", label: copy.strategy.auto },
                  { id: "multi", label: copy.strategy.multi },
                ];
                const engineRows = state.settings.enabledEngines.map((id) => {
                  const engine = engineById.get(id);
                  return {
                    id,
                    label: engine ? (lang === "zh" ? engine.labelZh || engine.label : engine.label) : id,
                    detail: id === current ? (lang === "zh" ? "当前" : "Current") : undefined,
                    active: id === current,
                  };
                });
                return [
                  ...base.map((item) => ({
                    ...item,
                    active: item.id === current,
                    detail: item.id === current ? (lang === "zh" ? "当前" : "Current") : undefined,
                  })),
                  ...engineRows,
                ];
              },
              onSelect: async (option: any) => {
                const id = String(option?.id ?? "");
                if (!id) return;
                const state = await fetchState();
                await saveSettings({ provider: id }, state.revision);
              },
            },
          });
          return () => {
            try { disposeOpen?.(); } catch {}
            try { disposeEngine?.(); } catch {}
          };
        }, "easy-search: slash commands");
      });
    },
  };
}
