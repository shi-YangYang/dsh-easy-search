# Tech Stack

## 运行环境

- Node.js `>=22.18`，ES Modules。
- DeepSeek Harness `^0.4.0-rc.1`（0.4.x）；当前验证版本为 DSH Desktop `0.4.0-rc.1`；插件发布版本 `0.1.1`。
- 包管理器：`pnpm`（仅用于依赖与打包；不引入宿主未使用的框架）。

## Host 端

- 目录：`lib/`。
- 入口：`lib/index.js`。
- 复用 DSH Host 服务：`ctx.web`、`ctx.tools`、`ctx.systemPrompt`、`ctx.settings`、`ctx.webServer`、`ctx.commands`、`ctx.connection`；`ctx.inject()` 的关联服务键使用 DSH 0.4 冒号形式（如 `connection:authentication`）。
- 依赖：`@deepseek-ai/schemastery`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/dsh-web-fetch-http`（复用原生匿名 HTTP 抓取器）。
- 不读取 `ctx.credentials`，不保存或解析搜索 API Key。

## Client 端

- 源码目录：`src/client/`，构建产物：`client/client.js`。
- UI：React 19（宿主页面提供运行时）、vendored BeUI 组件（Button / Tabs / Select / Input，MIT）与 Radix UI primitives（Switch / RadioGroup / Collapsible，MIT，见 `THIRD_PARTY_NOTICES.md`）、Tailwind CSS 4、lucide-react。
- 组件边界：`src/client/components.tsx` 是唯一项目 UI 封装层；页面（`App.tsx`、`tabs/*`）只组合这些封装，不直接手写原生 `button` / `input` / `textarea` / `select`，也不直接导入 `beui/`。输入框固定使用 BeUI 规格，不允许自定义尺寸或拖拽缩放；按钮只用库的默认、大号或图标规格，不使用 `size="sm"`；折叠分组标题由 BeUI Button 二次封装并统一高度与内边距。
- 信息架构：只保留控件标签、主操作和必要状态，不放解释性小字、说明段落、分组摘要或冗余标题。默认“开始使用”页只有状态、主操作和来源数/接通状态；“高级设置”为六个默认收起的单行分组，展开后只显示控件与字段标签，重置只有按钮加二次确认；专家选项直接平铺字段网格，无嵌套子标题。控件尺寸、间距与字号由 `styles.ts` 的 DSH 语义 Token 统一管理，文字不小于 13px。
- 构建：esbuild + `@tailwindcss/cli`，由 `scripts/build-client.mjs` 包装为 DSH `window.__ModuleLoader__.load` 模块。
- 样式：只使用 `--dsw-alias-*` 主题 Token 语义，不写死明暗主题颜色。

## 目录与职责

| 目录 | 职责 |
|---|---|
| `lib/engines/` | 18 个免 Key 搜索引擎适配器与公共辅助函数 |
| `lib/core/` | 引擎选择、搜索服务、抓取提供方、桥接状态、工具注册 |
| `lib/` | 其余工具实现（研究、学术、垂直领域、平台、天气等）及入口 |
| `src/client/` | 控制面板源码、样式与构建辅助组件 |
| `client/` | 构建后的浏览器模块（入库，供插件直接加载） |
| `tests/` | Node 内置测试运行器测试 |
| `scripts/` | 构建与发布校验脚本 |
| `docs/` | 插件详情文档与详情图 |
| `locale/` | 插件市场与插件管理器展示元数据 |

## 命令

- `pnpm build`：构建 Client 模块（同时生成 Tailwind 样式）。
- `pnpm test`：运行 Host / 工具单元测试（`node --test`）。
- `pnpm run check`：检查构建产物、清单与指纹清理情况。
- `npm pack --dry-run`：检查实际打包文件列表。

## 数据与持久化

- 搜索缓存：进程内 LRU。
- 引擎冷却：`~/.dsh/easy-search-cooldowns.json`。
- 研究正文缓存：`~/.cache/dsh-easy-search/research.db`（`node:sqlite` 可用时；可用 `EASY_SEARCH_CACHE_DIR` 覆盖；不可用时静默降级为禁用）。

## 外部免费服务

Bing、DuckDuckGo HTML/Lite、AnySearch、SearXNG 公共实例、自建 Degoog、Exa MCP 匿名档、Tavily 匿名档、Keenable MCP、Firecrawl 匿名档、Parallel MCP、You.com 免费档、Antigravity CLI、百度/360/搜狗/微信/今日头条 HTML 搜索、Open-Meteo、GitHub API、V2EX、Bilibili、Reddit、Hacker News、Stack Overflow、Wikipedia、npm registry、YouTube、Vimeo、掘金、豆瓣、Qiita、PyPI、crates.io、endoflife.date、Hugging Face、OpenLibrary、OpenAlex、Crossref、arXiv、Semantic Scholar、PubMed、Europe PMC、DOAJ、ChinaXiv、OpenAIRE、NVD、OSV、CISA KEV、Yahoo Finance、CoinGecko、Frankfurter、SEC EDGAR、IMF、CFETS、巨潮资讯、World Bank、Wikidata、Open-Meteo、RDAP、GLEIF、Google News RSS、GDELT 等公开接口。
