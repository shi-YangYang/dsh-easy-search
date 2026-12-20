# dsh-easy-search — 小洋 Easy Search

![小洋 Easy Search：为 DeepSeek Harness 打造的免费搜索与抓取控制面板](./assets/banner.svg)

[![GitHub package version](https://img.shields.io/github/package-json/v/shi-YangYang/dsh-easy-search?style=flat-square)](https://github.com/shi-YangYang/dsh-easy-search/blob/main/package.json)

[![License: MIT](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)](./LICENSE)

[![DSH 0.3.x](https://img.shields.io/badge/DSH-0.3.x-2563eb?style=flat-square)](https://github.com/deepseek-ai/deepseek-harness)

[![No API key](https://img.shields.io/badge/API%20key-not%20required-06b6d4?style=flat-square)](./docs/DETAIL.md)

小洋 Easy Search：免费免 Key 的 DSH 多引擎搜索、网页抓取与研究工具面板，融合原生 web_search / web_fetch。

[English](./README.md) | 简体中文

![小洋 Easy Search 控制面板](./assets/screenshot.png)

![小洋 Easy Search 功能概览](./assets/preview.svg)

## 目录

- [安装](#安装)
- [使用](#使用)
- [功能](#功能)
- [配置](#配置)
- [开发](#开发)
- [贡献](#贡献)
- [许可证](#许可证)

## 安装

在 DSH Desktop 中打开 **插件 → 发现**，搜索 `dsh-easy-search` 并安装；也可以在终端使用 DSH CLI：

```bash
dsh plugin --profile desktop add dsh-easy-search
```

`desktop` 是桌面端 profile；如果你使用其他 profile，把 `desktop` 换成对应名称（例如 `web`）。安装完成后，侧栏会出现 **小洋 Easy Search** 入口。

## 使用

点击侧栏的 **小洋 Easy Search** 打开控制面板。日常只需要看 **开始使用**，高级选项全部收在 **高级设置** 里：

- **开始使用**：一眼看清当前状态——有多少个可用的免费搜索来源、DSH 自带的搜索和网页读取是否已接通，以及是否需要填密钥（不需要）。需要操作时只有“一键接通”和“测试一下搜索”两个大按钮；其余内容用大白话说明已经替你设置好的四件事：自动选择来源、一个不行自动换下一个、需要时再读取网页正文、看过的网页短暂保存。
- **高级设置**：默认全部收起，只有确实想调整时才展开。六个分组分别是 **搜索方式**、**搜索来源**、**工具与配合**、**日常偏好**、**网页读取与缓存**、**专家选项**。平时完全不用改；改动后页面顶部才会出现“撤销更改”和“保存设置”，保存前不会影响正在使用的配置。“恢复初始设置”也收在这里，需要二次确认。

搜索模式默认是“自动选择”，18 个免费来源中已选好可直接使用的来源，11 个能力默认全部开启，回退顺序、浏览器补读、匿名备用通道、网页缓存和安全搜索也都有内置策略，不需要小白逐项配置。想微调时：在 **搜索方式** 里改模式或备用顺序；在 **搜索来源** 里开关来源或测试；在 **工具与配合** 里管理 DSH 接入与工具开关；在 **日常偏好** 里改结果过滤、搜索语言和界面语言；在 **网页读取与缓存** 里开关浏览器补读、匿名备用通道、正文整理与缓存；性能数字、自建实例、网络代理、浏览器路径、屏蔽域名、地区与提示语言统一放进默认收起的 **专家选项**。

首次加载时，插件会自动把未设置或处于默认/旧版值的 `web.searchProvider` 与 `web.fetchProvider` 接到 `easy-search`；已显式选择其他提供方的配置不会被覆盖。之后可在 **开始使用** 一键接通，或在 **高级设置 → 工具与配合** 里分别调整搜索与网页读取的接入方式。

### 原生工具

安装并接入后，DSH 原生的 `web_search` 与 `web_fetch` 直接使用本插件：

```text
web_search("DeepSeek Harness 最新更新")   # 走当前搜索模式与免费引擎回退链
web_fetch("https://example.com/page")     # DSH 原生 HTTP → 本地浏览器渲染 → 可选 Parallel 匿名兜底
```

搜索结果只包含来源标题、链接和摘要，正文由 `web_fetch` 或 `research` 按需获取。

### 斜杠命令

| 命令 | 作用 |
| --- | --- |
| `/easy-search` | 打开小洋 Easy Search 控制面板 |
| `/easy-search-engine` | 弹出搜索方式与来源的快捷选择；保持“自动选择”即可 |

### 内置工具

| 工具 | 作用 |
| --- | --- |
| `advanced_search` | 带时间过滤（`day` / `week` / `month` / `year`、`3d`、`12h`、`YYYY-MM-DD`）或指定引擎/模式的搜索 |
| `multi_search` | 并发查询多个引擎，合并 URL、去重、按域名交错并标注 `seenIn` |
| `platform_search` | 在 GitHub、V2EX、Bilibili、Reddit、Hacker News、Stack Overflow、Wikipedia、npm、YouTube、Vimeo、掘金、豆瓣、Qiita 内搜索 |
| `video_search` | 通过 Bing Videos 与 DuckDuckGo Videos 查找视频 |
| `weather` | 通过 Open-Meteo 获取当前天气与 1–7 天预报 |
| `free_search_test` | 测试免费引擎可用性、结果数量与错误分类 |
| `research` | 多引擎搜索 + 抓取正文，输出带来源、正文摘录、注记与质量评估的证据包 |
| `cache_search` | 在 `research` 已抓取的本地正文缓存中，按配置的保留时间内全文检索 |
| `domain_search` | 查询软件包、版本、论文、漏洞、金融、事实、新闻与法律等免费垂直数据源 |
| `scholar_fulltext` | 按 DOI、URL 或学术查询抓取开放获取全文并提取正文 |
| `scholar_citations` | 按 DOI 查询参考文献与被引论文（OpenAlex，必要时 Semantic Scholar 兜底） |

开启**工具箱模式**后，长尾工具会收起，只向模型暴露一个 `extra_search({ mode, args })` 入口，适合工具列表较长时减少上下文占用。`advanced_search` 始终单独保留。

## 功能

- **全部免费、无需 API Key**：只保留 18 个免 Key 搜索引擎与公开数据源，不包含付费 API、付费额度或密钥字段。
- **原生融合**：在 DSH 的 `ctx.web` 服务上注册 `easy-search` 搜索与抓取提供方，原生工具名称、参数与输出格式保持不变。
- **智能路由与回退**：按查询语言、意图与时间过滤需求排序，失败、限流或验证码会自动冷却并回退到下一个引擎。
- **并发聚合**：`multi` 模式与 `multi_search` 并发查询多个引擎，合并重复 URL 并按域名交错展示，便于交叉验证。
- **研究证据包**：`research` 抓取页面正文、清理 HTML、写入本地缓存并估算证据质量；`cache_search` 按配置的保留时间（默认 5 分钟，最长 60 分钟）检索正文。
- **网页抓取增强**：默认复用 DSH 原生 `HttpFetchProvider`；正文过短或遇到验证页时，使用本机已安装的 Chrome / Edge 无头渲染；可显式开启 Parallel 官方匿名抓取兜底（不发送带查询参数的 URL）。
- **面向所有人的原生控制面板**：页面控件基于 BeUI（Button、Tabs、Select、Input）与 Radix UI（Switch、RadioGroup、Collapsible）二次封装，页面不手写原生按钮或输入框；所有输入框使用 BeUI 固定规格，不存在可拖拽缩放的文本框；正文最小 13px，主要说明 14.5–15.5px。默认只展示“开始使用”和一键操作，策略内置、高级选项折叠，支持浅色/深色主题、移动端、键盘操作和明确的保存反馈。
- **透明的配置归属**：所有配置保存在 DSH profile 的 `easy-search` 命名空间中，可一键恢复默认，不改写 DSH 其他插件配置。

### 免费搜索引擎

| 分组 | 引擎 |
| --- | --- |
| 通用搜索 | Bing、DuckDuckGo、DuckDuckGo Lite、AnySearch、SearXNG、Degoog |
| AI 搜索（匿名/免 Key 档） | Exa、Tavily、Keenable、Firecrawl、Parallel、You.com |
| 中文网页 | 百度网页、360 搜索、搜狗搜索、微信文章、今日头条 |
| 本地 CLI | Antigravity CLI（需本机安装并已登录，可选 `AGY_MODEL`） |

SearXNG 与 Degoog 需要你在 **高级设置 → 专家选项** 里填写自己的实例地址；Antigravity CLI 需要本机安装对应命令。未满足条件的引擎会自动跳过，不会阻塞其他引擎。

## 配置

配置可通过控制面板管理，保存在 profile 的 `easy-search` 行中。主要字段：

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `provider` | `auto` | 搜索模式：`auto`、`multi` 或某个已启用引擎 id |
| `enabledEngines` | 11 个默认引擎 | 启用的免费引擎列表；空列表会报错 |
| `fallbackOrder` | 18 个引擎的推荐顺序 | 失败、限流、冷却时的回退顺序 |
| `disabledTools` | `[]` | 关闭的内置工具 id |
| `toolbox` | `false` | 工具箱模式：仅暴露一个 `extra_search` 入口 |
| `safeSearch` | `off` | `off` / `moderate` / `strict` |
| `bingMarket` | 空 | Bing 市场代码（如 `zh-CN`、`en-US`），空为自动 |
| `lang` / `uiLang` / `promptLanguage` | `zh` / 自动 / `en` | 搜索语言、界面语言、系统提示语言 |
| `cache` / `cacheTtl` | `true` / `5` | `research` 正文缓存开关与保留时间（分钟，0–60）；同时限制短时搜索结果缓存 |
| `multiMaxEngines` / `multiMinSources` / `multiMaxResults` / `searchBudgetMs` | `4` / `2` / `20` / `30000` | 并发引擎上限、最少来源数、默认结果数与搜索时间预算 |
| `searxngInstances` / `degoogInstances` | `[]` | 自建实例地址（界面中用英文逗号分隔） |
| `blockedDomains` | `[]` | 屏蔽域名（界面中用英文逗号分隔），搜索结果与抓取都会跳过 |
| `searchProxy` | 空 | 搜索代理（`http://` / `https://` / `socks5://`），留空使用环境代理 |
| `browserFetch` / `browserPath` | `true` / 自动 | 浏览器渲染兜底与浏览器路径（经逐跳校验的本机防护代理） |
| `parallelFetch` | `off` | `keyless` 时启用 Parallel 匿名抓取兜底 |
| `extract` | `off` | `simple` 时在返回前提取正文主体 |
| `webIntegration` | `true` | 首次加载时自动接入默认/旧版提供方；在面板做显式选择后持久化为 `false`，恢复默认不会重新覆盖 |

运行环境变量：`EASY_SEARCH_CACHE_DIR` 覆盖正文缓存目录（默认 `~/.cache/dsh-easy-search`）；`EASY_SEARCH_COOLDOWN_FILE` 覆盖冷却状态文件；`AGY_MODEL` 覆盖 Antigravity CLI 使用的模型。

## 开发

要求 Node.js ≥ 22.18、pnpm，以及 DSH 0.3.x。

```bash
pnpm install
pnpm run build      # Tailwind + esbuild 生成带 ModuleLoader 包装的 client/client.js
pnpm test           # Node 内置测试运行器
pnpm run check      # 清单、locale、图标、README、产物与免费范围检查
npm pack --dry-run  # 查看发布内容
```

目录结构：

- `lib/engines/`：引擎目录、免费搜索实现与文本工具。
- `lib/core/`：路由与服务、抓取提供方、配置校验、桥接鉴权、工具注册。
- `lib/research.js`、`lib/domain_engines*.js`、`lib/scholar_*.js`：研究、垂直数据与学术工具。
- `src/client/`：React 控制面板；`components.tsx` 是 BeUI + Radix 的项目封装层，`tabs/` 为两个页签及折叠分组，`beui/` 为 vendored BeUI 源码。
- `scripts/`、`tests/`：构建、发布检查与单元测试。

## 贡献

欢迎通过 [GitHub Issues](https://github.com/shi-YangYang/dsh-easy-search/issues) 反馈问题，也欢迎提交 Pull Request。提交前请运行 `pnpm test` 和 `pnpm run check`，并保持仅使用免费、免 Key 的能力范围。

## 许可证

[MIT](./LICENSE) © 2026 小洋 (shi-YangYang)

第三方组件许可见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
