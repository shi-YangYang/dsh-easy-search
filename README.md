# dsh-easy-search — Easy Search by 小洋

![Easy Search by 小洋: free search and fetch control panel for DeepSeek Harness](./assets/banner.svg)

[![GitHub package version](https://img.shields.io/github/package-json/v/shi-YangYang/dsh-easy-search?style=flat-square)](https://github.com/shi-YangYang/dsh-easy-search/blob/main/package.json)

[![License: MIT](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)](./LICENSE)

[![DSH 0.3.x](https://img.shields.io/badge/DSH-0.3.x-2563eb?style=flat-square)](https://github.com/deepseek-ai/deepseek-harness)

[![No API key](https://img.shields.io/badge/API%20key-not%20required-06b6d4?style=flat-square)](./docs/DETAIL.en.md)

Easy Search by 小洋: keyless multi-engine search, fetch and research tools for DSH with native web_search / web_fetch.

English | [简体中文](./README.zh-CN.md)

![Easy Search by 小洋 control panel](./assets/screenshot-en.png)

![Easy Search feature overview](./assets/preview-en.svg)

## Table of Contents

- [Install](#install)
- [Usage](#usage)
- [Features](#features)
- [Configuration](#configuration)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

## Install

Open **Plugins → Discover** in DSH Desktop, search for `dsh-easy-search`, and install it. From a terminal, use the DSH CLI:

```bash
dsh plugin --profile desktop add dsh-easy-search
```

`desktop` is the Desktop profile; replace it with your profile name (for example `web`) when needed. After installation, **Easy Search by 小洋** appears in the sidebar.

## Usage

Open the panel from the sidebar. It has three tabs:

- **Search**: choose Smart routing, Concurrent merge or Preferred engine, toggle the 18 free engines, reorder fallbacks and test engines individually.
- **Tools**: manage the 11 built-in tools, Toolbox mode, and the native DSH `web_search` / `web_fetch` integration.
- **Preferences**: safe search, Bing market, search/interface language, instances, proxy, cache and browser fetch fallback.

On first load, the plugin points an unset `web.searchProvider` / `web.fetchProvider`, or a factory/legacy value, at `easy-search`. An explicitly selected external provider is never overwritten. Use the Tools tab to connect Easy Search again or return to the DSH native provider at any time.

### Native tools

Once connected, DSH's own tools use this plugin directly:

```text
web_search("latest DeepSeek Harness updates")   # current search mode and free-engine fallback chain
web_fetch("https://example.com/page")           # DSH native HTTP → local browser → optional Parallel anonymous fallback
```

Search results contain source titles, URLs and snippets; full page bodies are fetched on demand by `web_fetch` or `research`.

### Slash commands

| Command | Effect |
| --- | --- |
| `/easy-search` | Open the Easy Search control panel |
| `/easy-search-engine` | Pop up a picker for search mode and enabled engines; selecting applies immediately |

### Built-in tools

| Tool | Purpose |
| --- | --- |
| `advanced_search` | Search with a time filter (`day` / `week` / `month` / `year`, `3d`, `12h`, `YYYY-MM-DD`) or a specific mode/engine |
| `multi_search` | Query multiple engines concurrently, merge duplicate URLs, interleave domains and tag `seenIn` |
| `platform_search` | Search GitHub, V2EX, Bilibili, Reddit, Hacker News, Stack Overflow, Wikipedia, npm, YouTube, Vimeo, Juejin, Douban or Qiita |
| `video_search` | Find videos through Bing Videos and DuckDuckGo Videos |
| `weather` | Current weather and a 1–7 day forecast via Open-Meteo |
| `free_search_test` | Test free engines and report availability, result counts and failure classes |
| `research` | Search, fetch page bodies and produce an evidence pack with sources, excerpts, notes and a quality estimate |
| `cache_search` | Full-text search over pages previously fetched by `research` within the configured cache retention |
| `domain_search` | Look up packages, releases, papers, advisories, finance, facts, news and legal sources on free vertical APIs |
| `scholar_fulltext` | Resolve open-access full text by DOI, URL or scholarly query and extract the body |
| `scholar_citations` | Get references and citing papers for a DOI (OpenAlex, Semantic Scholar fallback) |

With **Toolbox mode** on, long-tail tools fold into one `extra_search({ mode, args })` entry to save tool-list context; `advanced_search` stays separate.

## Features

- **Free-only, keyless**: 18 keyless engines and public vertical sources only. No paid APIs, billing tiers or API-key fields.
- **Native integration**: registers `easy-search` search and fetch providers on DSH's `ctx.web` service; native tool names, parameters and output shapes stay intact.
- **Smart routing**: orders engines by query language, intent and time-filter needs; failures, rate limits and captchas cool down and fall back automatically.
- **Concurrent merge**: `multi` mode and `multi_search` query several engines at once, deduplicate URLs and interleave by domain for cross-source verification.
- **Research evidence pack**: `research` fetches and cleans page bodies, stores them in a local cache and estimates evidence quality; `cache_search` searches the configured retention window (default 5 minutes, up to 60).
- **Fetch enhancement**: reuses DSH's native `HttpFetchProvider`; renders short or challenged pages with local Chrome/Edge; optional Parallel official anonymous fallback never sends URLs with query strings.
- **Native control panel**: DSH theme tokens and BeUI components, light/dark aware, responsive, keyboard accessible, with immediate save feedback.
- **Clear ownership**: all settings live in the profile's `easy-search` namespace, can be restored to defaults, and never rewrite other plugins' configuration.

### Free engines

| Group | Engines |
| --- | --- |
| General | Bing, DuckDuckGo, DuckDuckGo Lite, AnySearch, SearXNG, Degoog |
| AI search (anonymous/keyless tiers) | Exa, Tavily, Keenable, Firecrawl, Parallel, You.com |
| Chinese web | Baidu HTML, 360 Search, Sogou, WeChat Articles, Toutiao |
| Local CLI | Antigravity CLI (local install and sign-in required; optional `AGY_MODEL`) |

SearXNG and Degoog require your own instance URLs in Preferences; Antigravity CLI requires the local command. Unavailable engines are skipped automatically and never block the chain.

## Configuration

Manage settings in the panel; values are stored on the profile's `easy-search` row. Main fields:

| Field | Default | Description |
| --- | --- | --- |
| `provider` | `auto` | Search mode: `auto`, `multi` or an enabled engine id |
| `enabledEngines` | 11 engines | Enabled free engines; an empty list reports a clear error |
| `fallbackOrder` | recommended order of 18 | Fallback chain on failure, rate limit or cooldown |
| `disabledTools` | `[]` | Built-in tool ids to hide |
| `toolbox` | `false` | Compact mode exposing only `extra_search` |
| `safeSearch` | `off` | `off` / `moderate` / `strict` |
| `bingMarket` | empty | Bing market code (for example `zh-CN`, `en-US`); empty selects automatically |
| `lang` / `uiLang` / `promptLanguage` | `zh` / auto / `en` | Search language, interface language and prompt language |
| `cache` / `cacheTtl` | `true` / `5` | Research page cache switch and retention in minutes (0–60); also bounds the short-lived search result cache |
| `multiMaxEngines` / `multiMinSources` / `multiMaxResults` / `searchBudgetMs` | `4` / `2` / `20` / `30000` | Concurrent engine cap, minimum sources, default result limit and total search budget |
| `searxngInstances` / `degoogInstances` | `[]` | Self-hosted instance URLs (one per line) |
| `blockedDomains` | `[]` | Domains skipped by search and fetch (one per line) |
| `searchProxy` | empty | Search proxy (`http://`, `https://`, `socks5://`); empty follows environment proxies |
| `browserFetch` / `browserPath` | `true` / auto | Browser render fallback and executable selection (runs behind a hop-by-hop validating loopback guard) |
| `parallelFetch` | `off` | Set `keyless` to enable Parallel anonymous fetch fallback |
| `extract` | `off` | Set `simple` to extract the main content before returning |
| `webIntegration` | `true` | Auto-connect default or legacy selections on first load; an explicit panel choice persists `false` and Reset never re-claims it |

Environment overrides: `EASY_SEARCH_CACHE_DIR` for the research cache directory (default `~/.cache/dsh-easy-search`), `EASY_SEARCH_COOLDOWN_FILE` for cooldown state, and `AGY_MODEL` for the Antigravity CLI model.

## Development

Requires Node.js ≥ 22.18, pnpm and DSH 0.3.x.

```bash
pnpm install
pnpm run build      # Tailwind + esbuild produce client/client.js in the ModuleLoader envelope
pnpm test           # Node built-in test runner
pnpm run check      # manifest, locale, icon, README, bundle and free-only policy checks
npm pack --dry-run  # inspect package contents
```

Layout:

- `lib/engines/`: engine catalog, keyless engine implementations and text helpers.
- `lib/core/`: routing/search service, fetch provider, settings validation, bridge authentication and tool registration.
- `lib/research.js`, `lib/domain_engines*.js`, `lib/scholar_*.js`: research, vertical data and scholarly tools.
- `src/client/`: React control panel and vendored BeUI components.
- `scripts/`, `tests/`: build, release checks and unit tests.

## Contributing

Questions and bug reports are welcome in [GitHub Issues](https://github.com/shi-YangYang/dsh-easy-search/issues); Pull Requests are welcome too. Run `pnpm test` and `pnpm run check` before opening a PR, and keep contributions within the free, keyless scope.

## License

[MIT](./LICENSE) © 2026 小洋 (shi-YangYang)

Third-party notices are in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
