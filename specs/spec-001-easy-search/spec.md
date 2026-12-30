# Spec

## 背景

`dsh-easy-search` 当前只有初始许可证。需要基于旧版上游搜索插件的免费能力，删除所有付费 API 与原作者指纹，以「Easy-Search」品牌交付一个可在 DSH 0.3.x 中直接安装使用的插件，并发布到 dsh-market。

## 目标

- 只保留 18 个免 Key 免费搜索引擎及所有免费工具方法，彻底移除付费/Key 依赖。
- 与 DSH 原生搜索、原生抓取和原生 Web 设置页做深度融合，而不是抢占后让原生能力失效。
- 提供完整控制面板，可切换搜索模式、启停引擎、调整顺序、启停工具和恢复默认。
- 提供原创品牌素材、详情图、完整中英文文档与真实截图，满足插件市场展示要求并提交收录。

## 非目标

- 不提供任何 API Key 输入、凭据管理、付费扩展安装、模型计费搜索、自动升级、MCP 扩展生态。
- 不重写 DSH 原生的 `web_search` 与 `web_fetch` 工具定义。
- 不保留旧版上游插件的许可证、作者、仓库链接、包名、命令、配置命名空间、截图或问题编号注释。

## 当前行为

仓库仅有 MIT 许可证与初始提交；本机 profile 已安装旧版上游搜索插件，其将 `web.searchProvider` 设为 `ddg`、`web.fetchProvider` 设为 `fs-quality-fetch`，并展示大量付费、需 Key 引擎。

## 目标行为

- 安装 `dsh-easy-search` 后，DSH 原生 `web_search` 调用本插件注册的 `easy-search` 搜索提供方，原生 `web_fetch` 调用本插件注册的 `easy-search` 抓取提供方。
- 抓取首层使用 DSH 原生 `HttpFetchProvider`，随后按需使用本机无头浏览器与可选 Parallel 免 Key 兜底。
- 若用户已显式选择其他原生/第三方提供方，插件不覆盖；面板显示当前状态并可一键接入或交还原生默认。
- 内置 Web 搜索与获取设置页自动列出本插件的搜索/抓取提供方。
- 面板可管理 18 个免费引擎、智能路由/并发聚合/指定引擎模式、工具开关、工具箱模式、语言/安全搜索/缓存等选项。

## 功能需求

### F1 免费搜索引擎

保留 `bing`、`ddg`、`ddg-lite`、`anysearch`、`searxng`、`degoog`、`exa`、`tavily`、`keenable`、`firecrawl`、`parallel`、`you`、`agy`、`baidu-html`、`so360`、`sogou`、`wechat`、`toutiao` 共 18 个免 Key 引擎；支持智能路由、并发聚合、显式指定引擎、时间过滤、回退、冷却、结果去重与质量门控。

### F2 工具方法

提供并保持可用：原生 `web_search`、原生 `web_fetch`、`advanced_search`、`multi_search`、`platform_search`、`video_search`、`weather`、`free_search_test`、`research`、`cache_search`、`domain_search`、`scholar_fulltext`、`scholar_citations`，以及工具箱模式下的 `extra_search`。不提供 `x` 平台（依赖付费 Grok CLI）与任何付费抓取/搜索层。

### F3 原生融合

- 搜索/抓取以 `ctx.web.registerSearchProvider` / `registerFetchProvider` 注册，id 均为 `easy-search`，带本地化 `title` 与 `description`。
- 仅当 `web.searchProvider` 为空、或为旧上游值 `ddg`，以及 `web.fetchProvider` 为空、`http` 或旧上游值 `fs-quality-fetch` 时自动接管；显式选择的 `deepseek-*` 或其他提供方不被覆盖。
- 面板提供搜索与抓取接入开关，写入/移除 `web` 配置项；重新选择原生默认时移除 `searchProvider` 并设 `fetchProvider: http`。
- `research` 工具通过当前选中的 `ctx.web.fetch` 获取正文。

### F4 控制面板

- 侧栏入口与 `main` 面板；插件包详情页与行配置页复用同一面板；`/easy-search` 打开面板，`/easy-search-engine` 快速切换模式/引擎。
- **极简两层信息架构**：默认“开始使用”页只展示品牌/版本、两页签、一句就绪状态、一个“一键接通”或“测试一下搜索”主操作，以及“来源数 + 是否接通”两项状态；不放 tagline、说明段落、策略卡片、副标题或脚注；不要求用户在首屏选择搜索模式、管理来源、调整顺序或逐个开关工具。
- **只保留标签与必要状态**：高级设置六个分组默认全部收起，收起时每行只有图标、分组名称和箭头，不显示分组摘要；展开后只保留控件、字段标签和必要的状态徽标（如已接通、待配置、繁忙、测试结果），移除所有说明段落、提示小字、卡片标题、子标题和重复计数标题。搜索方式的选项只有名称与图标；搜索来源为扁平名称/开关/测试列表，不显示引擎介绍、推荐徽标或分组小标题；工具只有接入状态、工具名称与开关；网页读取只有开关、缓存数量和清空按钮；专家选项直接平铺字段网格，不再套子分组标题。恢复默认在高级设置底部只有一个按钮，点击后二次确认；只有存在未保存修改时，页面顶部才出现“撤销更改”和“保存”。
- **严格执行组件库二次开发**：页面交互控件只能通过项目 UI 层调用 BeUI（Button、Tabs、Select、Input）与 Radix UI（Switch、RadioGroup、Collapsible）封装，页面源码不直接手写原生 `button` / `input` / `textarea` / `select`；所有输入框使用 BeUI 固定规格，不允许浏览器拖拽调整大小或按页面自定义尺寸；不使用库的 `sm` 小号按钮。手写样式只使用 DSH 主题 Token，正文字号不低于 13px，主要说明 14.5–15.5px。
- **小白话但极简的文案**：中文为主、英文同步；只保留可操作标签、按钮、必要状态与简短操作反馈（如“已保存”“已接通”“搜索正常”），不使用教程式说明、解释段落、空泛副标题或语气填充；斜杠命令选项和插件摘要同样不显示说明段落；`copy.ts` 只保留界面实际使用的键。技术术语留在字段名、工具名或 README/技术文档中。
- 所有修改经 Host 桥接保存：volatile 字段通过 `settings.mutate` 立即生效，工具箱模式通过 `configEditor.edit` 持久化并触发插件重载；界面反馈保存结果。
- 界面文案简体中文为主，适配明暗主题（只用 DSH 主题 Token），适配窄屏。

### F5 品牌与发布

- npm 包名 `@shi-yangyang/dsh-easy-search`（npm 因名称近似拒绝非作用域 `dsh-easy-search`），仓库名与插件 ID 仍为 `dsh-easy-search`；MIT 许可证，权利人为「小洋 (shi-YangYang)」。
- 源文件、产物、文档与元数据中不得出现上游包名、作者、仓库 URL、旧配置/命令名或旧问题编号痕迹；英文短语 `free search` 仅允许出现在普通描述中。
- 提供 `icon.svg`、`assets/banner.svg`、`docs/DETAIL.md` 与中文详情图、真实控制面板截图、英文 `README.md` 与 `README.zh-CN.md`。
- 推送 GitHub `main`；发布 npm 公开包 `@shi-yangyang/dsh-easy-search`（初代 `0.1.0`，DSH 0.4 兼容更新 `0.1.1`、`0.1.2`）；向 dsh-market 的收录仓库提交 PR（含插件详情主图）。

## 边界条件

- 全部引擎关闭时返回明确错误；冷却中的引擎自动跳过；部分引擎失败时返回可用结果并注明降级。
- 用户显式配置的提供方不被自动覆盖；旧上游配置 `ddg` / `fs-quality-fetch` 可平滑迁移。
- `degoog` 未配实例时不进入自动链；`agy` 需要本机 CLI，缺失时给出明确错误；HTML 搜索引擎默认不在自动链，启用后参与。
- Host 桥只接受已认证的本机 DSH 连接；不暴露密钥，因为不再保存任何搜索 Key。
- 缓存、冷却、研究报告目录均在用户目录下，不写入项目仓库。

## 技术约束

- Node >=22.18；DSH 0.4.0-rc.2；ESM。
- Client 只能通过 `window.__ModuleLoader__.load` 注册，不导入 DSH Client 内部包。
- Host 不访问 `ctx.credentials`；不得存在付费 API 客户端模块。
- 单文件保持职责单一，入口只做编排。

## 兼容性要求

- 兼容 DSH Desktop 0.4.0-rc.2 及 `^0.4.0-rc.2` 覆盖的 0.4.x 系列；不再声明 0.3.x 兼容。
- 旧上游配置值 `ddg` / `fs-quality-fetch` 自动迁入 `easy-search`；用户自定义的其他提供方保持不变。
- 不改变 DSH 原生 `web_search` / `web_fetch` 的输入输出契约。

## 验收标准

- [ ] 源码中不存在任何付费引擎实现、API Key 字段、凭据服务调用或付费扩展入口。
- [ ] 18 个免费引擎全部注册且可通过 `free_search_test` 与单元测试验证路由。
- [ ] 原生 `web_search` 与 `web_fetch` 在运行中的 DSH 中实际经 `easy-search` 工作。
- [ ] 显式选择的其他提供方不会被覆盖；面板可切换接入状态。
- [ ] 面板在已安装插件中渲染，首屏只展示状态、主操作与内置策略；高级分组默认折叠，核心控件可操作并持久化，窄屏无横向溢出。
- [ ] 页面交互控件全部基于 BeUI / Radix UI 封装，无原生手写按钮或输入框、无小号按钮、无自定义/可缩放输入框，手写字号不低于 13px。
- [ ] `pnpm test`、`pnpm build`、`pnpm run check`、`npm pack --dry-run` 通过。
- [ ] 仓库与包内无上游指纹；非原文通用英文短语除外。
- [ ] 品牌素材、详情文档、英文与中文 README 完整。
- [ ] GitHub 推送成功；npm 发布与 dsh-market 收录 PR 已执行或记录明确阻塞证据。

## 待确认问题

无。用户已明确授权自行决策，并指定仅使用 `main` 分支、每个部分完成后提交。
