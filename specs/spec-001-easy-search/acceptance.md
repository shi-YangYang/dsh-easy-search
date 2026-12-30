# Acceptance

## Result
PASS

历史记录：首轮验收 FAIL（原生选择持久化、工具独立开关、缓存语义、浏览器 SSRF、残留指纹、Token 与本地化素材），多轮返工后由独立验收 Agent 复验 `be42c3c` PASS。随后用户反馈组件库、输入框尺寸、字号与小白化问题，界面在 `c839f36`、`42afefd`、`68c1ac6` 重构；独立验收在 `68c1ac6` 发现下拉裁切等 4 项问题，`0224485` 修复后复验 PASS。用户继续反馈“解释性小字和 title 还是多，去掉”，`809df3d`、`fccf905` 完成极简重构；独立验收在 `fccf905` 发现未接通首屏双按钮、预览 SVG 推广脚注、静态检查绕过及测试汇总语言残留 4 项问题，返工提交 `2ed33aa` 修复后，由新的独立验收 Agent 复验 **PASS**。用户随后询问为何产品名为“小洋 Easy Search”，要求直接叫 `Easy-Search`；`012f6c0` 将全部可见产品名统一为 **`Easy-Search`**，由新的独立验收 Agent 复验 **PASS**。用户再要求将初代版本定为 **v0.1.0** 并完成提交、推送、npm 发布与插件市场上架（PR 附图）；`78f4e5b` 将 manifest、运行时版本常量、测试 fixture 与真实截图统一到 v0.1.0 并推送。独立验收在 `78f4e5b` 发现 7 个文件 8 处首方出站 User-Agent 仍自称 `dsh-easy-search/1.0`；`2611bdd` 新增 `lib/version.js` 单一常量、所有 UA 由 `PACKAGE_VERSION` 派生并在 `scripts/check.mjs` 固化版本一致性检查，由新的独立验收 Agent 复验 **PASS**。用户随后完成 npm 登录与发布授权：首次发布因 npm 名称近似策略 E403 拒绝非作用域名，`2211bd1` 将 npm 包名、`cordis.patch.yml` 行名与 client wrapper id 统一为作用域包 **`@shi-yangyang/dsh-easy-search`**；公开 npm 包 `@shi-yangyang/dsh-easy-search@0.1.0` 已发布并通过注册表、tarball 摘要及全新 DSH profile 安装验证，独立复验 **PASS**（无阻塞缺陷，Required Rework：无）；市场 PR #24774 已更新主图、描述与 npm 信息；独立验收在 `2211bd1` 复验 PASS。市场 PR #24774 随后于 `2026-12-20T17:05:06Z` 通过 `check`、`18:26:16Z` 通过 `Submission gate`，于 `19:46:03Z` 由维护者 fkysly 合并（merge commit `bd823e037cffe8815fa693b82cc96890979df394`），`main` 数据条目已确认存在。用户随后在 Desktop 遇到旧 profile 依赖别名 `dsh-easy-search` 与新作用域包 client wrapper id 不一致导致的页面同步错误；已用 `plugin_manager` 移除旧别名并从 npm 重新安装 `@shi-yangyang/dsh-easy-search@0.1.0` 迁移 Desktop profile，隔离 npm profile 实机验证客户端正常加载且无报错。用户于 2026-12-27 报告 DSH 升级并同步更新插件：当前 DSH Desktop 为 `0.4.0-rc.1`，旧 `0.1.0` 因 `engines.dsh <0.4.0-0` 被拒绝。`da06a1c` 将插件版本升到 **`0.1.1`**，将 `engines.dsh`、`dsh.engines.dsh`、peer/dev 依赖与锁定文件升级到 `^0.4.0-rc.1`（Cordis `^4.3.0`、Schemastery `^3.21.0`），刷新四张 v0.1.1 截图并更新 README 的 DSH 0.4.x 声明。首轮独立复验 `reviewer13` 发现两个返工项：桥接认证上下文仍用旧式关联服务键 `connection.authentication`（改为 `connection:authentication` 并加检查），以及 tools 截图未显示版本（`1cd4629` 重新截图）；`reviewer14` 复核代码与实机通过但又发现 README 开发要求仍写 0.3.x 与决策末句笔误（`f29531b` 修正并加 README 检查）；新的独立复验 `reviewer15` 结论 **PASS**（49 tests、check、80 文件 pack 全部通过，Required Rework：无）。当前最终代码基线为 `f29531b`。用户完成 npm 登录与发布 OTP 后，`@shi-yangyang/dsh-easy-search@0.1.1` 于 `2026-12-27T15:00:17Z` 在 npm 成功发布，`dist-tags.latest=0.1.1`；公开 tarball HTTP 200、954,267 bytes、80 文件，shasum 与 integrity 和本地 pack 完全一致，并在全新隔离 DSH `0.4.0-rc.1` profile 从 npm 安装成功；Desktop profile 已切回正式 npm `0.1.1` 并启用。

用户于 2026-12-30 再次报告 DSH 升级并要求适配插件：运行版本为 DSH Desktop `0.4.0-rc.2`。`86837a1` 将插件补丁版本升到 **`0.1.2`**，`engines.dsh` 与 `dsh.engines.dsh` 改为 `^0.4.0-rc.2`，DSH peer/dev 依赖与锁定文件对齐 `0.4.0-rc.2`，刷新四张 v0.1.2 截图并更新 README、Spec、技术栈与 Decision 0010；业务代码未改。独立验收 `reviewer16` 结论 **PASS**（49 tests、check、构建、80 文件 pack、四张截图与隔离 DSH rc.2 实机全部通过，无 Required Rework）。当前最终代码基线为 `86837a1`。用户完成 npm 登录与发布 OTP 后，`@shi-yangyang/dsh-easy-search@0.1.2` 于 `2026-12-30T06:56:32.787Z` 发布到 npm，`dist-tags.latest=0.1.2`；公开 tarball HTTP 200、954,425 bytes、80 文件，shasum 与 integrity 均与本地 pack 完全一致，并在全新隔离 DSH `0.4.0-rc.2` profile 从 npm 安装成功；Desktop profile 已安装正式 npm `0.1.2`，返回 `enabled:true`、`application:applied`、`warnings:[]`，搜索/抓取工具恢复激活。

## Spec Coverage

| 验收项 | 结果 | 证据 |
| --- | --- | --- |
| F1 免费引擎 | 通过 | 18 个免 Key 引擎在目录中注册；无付费引擎、API Key 字段、凭据服务访问或付费客户端；路由、回退、冷却、去重、质量门控与免费范围测试通过。本阶段未修改后端生产代码。外部免费服务可能限流或改版，不将全部 18 源的实时可达作为保证。 |
| F2 工具方法 | 通过 | 11 个内置工具 + 原生 `web_search` / `web_fetch`；`research` 与 `cache_search` 各自独立注册、可单独关闭与恢复；工具箱模式与 `extra_search` 分发有测试；界面工具名与 11 个工具一一对应。 |
| F3 原生融合 | 通过 | `easy-search` 注册为搜索与抓取 provider；首装仅接管未设置/出厂/旧值；面板显式选择先持久化 `webIntegration:false`，重载后仍保持原生；真实 4xx/5xx 原样返回；浏览器兜底强制经过回环防护代理，逐跳校验并连接已验证 IP；Parallel 仅处理已校验、无查询串 URL。本轮实机验证未接通首屏仅“一键接通”，点击后搜索与网页读取恢复接通。 |
| F4 极简控制面板 | 通过 | 两页签。“开始使用”只有品牌/版本、两页签、一句状态标题、**唯一主操作**和“来源数 + 是否接通”两项状态；按状态互斥显示：有来源未接通仅“一键接通”，已接通仅“测试一下搜索”，零可用来源仅“去启用搜索来源”。已移除 tagline、hero 说明、策略卡片、四项策略、脚注及重复的免费无密钥状态。 |
| F4 高级设置与专家选项 | 通过 | 默认全部收起时只有六个单行分组（图标 + 名称 + 箭头）及底部“恢复初始设置”按钮，无摘要、lead、恢复标题/说明；展开后只保留控件、字段标签和必要事实徽标/错误反馈：单选只留名称与图标；来源为 18 项扁平名称/开关/测试（保留待配置、冷却倒计时、测试结果），无引擎描述、推荐徽标或分组小标题；工具只有接入状态与操作、工具名称与开关、精简工具列表名称；日常偏好仅三个下拉字段；网页读取仅四个开关行、缓存数量与清空按钮；专家选项无嵌套子分组、说明或提示，12 个字段直接平铺为网格。恢复默认只有一个按钮，第一次点击变为“取消 / 确认恢复”。 |
| F4 组件库与排版 | 通过 | `components.tsx` 是唯一项目 UI 封装层，统一导出 BeUI Button/Input/Tabs/Select 与 Radix Switch/RadioGroup/Collapsible；页面只从 `components.js` 取 UI。无原生 `button/input/textarea/select`、无 `size="sm"`；运行态无 textarea/原生 select，10 个输入统一为 BeUI 固定规格 42px 高且不可缩放；所有手写色值走 DSH Token，可见叶子文字最小计算字号 13px。 |
| F4 下拉与文案一致性 | 通过 | 六个分组全部展开时，结果过滤/搜索语言/界面语言/搜索地区 Bing/给模型的说明语言五个下拉的选项均以真实鼠标中心命中并成功选择，位于视口内且无遮挡。测试汇总保存结构化 `{ok,tested}`，按当前界面语言格式化：中文“可用 1 / 1” → English“1 of 1 available” → 撤销回中文。中英文 `copy.ts` 各 129 个叶子键集合一致且无未使用键；内嵌摘要只保留品牌、两项状态与打开按钮，斜杠命令只保留选项名称与当前标记。 |
| F5 品牌与发布 | 通过（GitHub + npm + 插件市场公开交付） | 产品显示名统一为 `Easy-Search`；npm 公开包名 `@shi-yangyang/dsh-easy-search@0.1.0`，GitHub 仓库/插件 ID 保持 `dsh-easy-search`，命令/命名空间不变。MIT，作者与版权仍署名小洋 (shi-YangYang)。品牌素材、双语详情、双语 README（安装命令已更新为 `dsh plugin --profile desktop add @shi-yangyang/dsh-easy-search`）、四张 2880×2080 极简真实截图、`screenshots.json`、中英文极简预览 SVG 完整。最终 `npm pack --dry-run --ignore-scripts --json` 为 `@shi-yangyang/dsh-easy-search@0.1.0`、80 个文件、929,170 bytes（解包 2,105,242 bytes），与公开 tarball 逐字节一致；市场 PR #24774 含 YAML、主图与 npm 信息，`check` 与 `Submission gate` 均通过并于 `2026-12-20T19:46:03Z` 合并上架（merge commit `bd823e037cffe8815fa693b82cc96890979df394`）；上游 `main` 的 `data/plugins/shi-YangYang__dsh-easy-search.yml` 已确认存在。 |
| F5 DSH 0.4 适配 | 通过（v0.1.1） | 运行版本 DSH `0.4.0-rc.1`；`engines.dsh` 与 `dsh.engines.dsh` 为 `^0.4.0-rc.1`；认证注入键为 `connection:authentication`；版本/测试/构建/打包/四张截图与隔离 DSH 实机全部通过，独立终验 PASS；npm 公开包 `@shi-yangyang/dsh-easy-search@0.1.1` 已发布（latest=0.1.1，tarball 954,267 bytes/80 文件，shasum `8bc472c72a0e755c7282df200280d6a6635f3bb5`），隔离 DSH 0.4 从 npm 安装成功，Desktop profile 使用正式 npm `0.1.1` 并已启用。 |
| F5 DSH 0.4.0-rc.2 适配 | 通过（v0.1.2，已发布） | 运行版本 DSH `0.4.0-rc.2`；`engines.dsh` 与 `dsh.engines.dsh` 为 `^0.4.0-rc.2`；依赖与锁定文件对齐 rc.2； `node --test` 49 pass、`check.mjs` 通过、两次构建均为 907,657 bytes/SHA-256 `201c151f…`，pack 为 80 文件/954,425 bytes（解包 2,128,874 bytes）、shasum `8fb7bad24db6c0c973a71672c0d0aaf292a5cee6`；四张真实 2880×2080 截图均显示 `v0.1.2`；隔离 rc.2 实机面板、11 工具、18 引擎、认证桥接 200、真实搜索成功、斜杠命令可用且 console/page/HTTP 错误为 0；独立验收 PASS。 |

### 本轮极简返工闭环

- 根因：上一版尽管已内置默认策略，界面仍把解释当主内容——首屏有 tagline、说明段落、策略卡片标题、四条策略小标题/说明与脚注；高级设置含页签引导、分组摘要、每个分组说明、单选描述、引擎推荐徽标/介绍/安装提示、工具描述、能力小标题/计数、工具箱状态句、恢复标题/说明、三个专家子标题及全部 hint。它们不承载操作，却持续增加文字与标题密度。
- 处理：首屏、高级设置、单选框、来源、工具、日常、网页、专家、恢复区、内嵌摘要与斜杠命令全部收敛为标签/操作/必要事实状态/简短反馈；`copy.ts` 删除未使用描述键，工具文案只留名称；`components.tsx` 移除 Card 与 hint/summary；删除相应 CSS 类与响应式规则。默认策略、18 个来源、11 个工具、缓存、安全搜索、语言、实例、代理、浏览器路径、屏蔽域名、原生接入与重置能力全部保留。
- 独立验收在 `fccf905` 提出并已修复的 4 项：
  1. 未接通首屏曾同时显示“一键接通”和“测试一下搜索”；现在三态互斥，每种状态仅一个主按钮，一键接通后恢复 ready 与唯一测试按钮。
  2. 两张预览 SVG 曾残留推广计数脚注；现已删除并缩短画布为 1200×600，`check.mjs` 改为检查极简首页标签并禁止旧推广句；在 `/tmp` 副本注入中英文旧脚注均被拒绝。
  3. `check.mjs` 的 helper/属性规则曾可被引号属性与旧 `es-summary-desc` 绕过；现在覆盖带引号、花括号及空白变体，并在 `/tmp` 副本做 17 组负向变体全部拒绝（`hint="…"`、`summary="…"`、`summary = '…'`、`hint = {"…"}`、`es-summary-desc`、`es-card-desc`、`es-section-lead`、`es-setting-desc`、`es-strategy-desc`、`es-source-hint`、`es-tagline`、`es-home-foot`、`es-reset-copy`、`es-tool-desc`、`es-choice-desc`、`es-subsection-head`、`es-hint--block`）。
  4. 测试汇总徽标曾保留切换前语言；现在保存计数并在渲染时按当前语言格式化，中→英→撤销回中实测通过。
- 本轮回归：首屏三态 + 高级六组 + 控件边界 + 下拉真实命中 + 核心功能流程由新的独立浏览器回归覆盖，172 项完整断言与 27 项定向断言通过，无控制台错误，430px 无溢出。

### 前序关键返工闭环

- 原生“交还原生”重载后保持：`manualProviderSettingsOps`、`planAutoIntegration`、`resetOps` 与桥接调用顺序测试、隔离 DSH 重载实测。
- 缓存：LRU 按当前 `cacheTtl` 校验 `createdAt`，禁用/0 清空并记住状态，重新启用再清空；`syncCachePolicy` 覆盖 save/reset/document-updated 与禁用期间零搜索；SQLite 正文缓存与 `cacheSize`、清空、重置一致；`Date.now` 过期调用已修复。
- 浏览器抓取：`browser_guard.js` 回环防护代理与逐跳校验，SSRF 分类器拒绝 `::127.0.0.1`、`::7f00:1` 及展开的 IPv4-compatible IPv6；Parallel 只处理无查询串 URL。
- 移除未使用付费传输/旧注释/源指纹；检查覆盖免费范围、凭据代码、legacy、locale、素材与 README 契约。
- 组件库：新增 Radix primitives，统一 `components.tsx` 封装；固定输入规格，移除 textarea/原生控件/自定义输入尺寸/`sm` 按钮；`check.mjs` 固化封装边界、禁止层外直接导入 BeUI、禁止 Input style/className/height/field 覆盖和字号 <13px。
- 折叠下拉：去掉 `.es-section`/内容 `overflow: clip/hidden`，打开分组 `z-index:5`，含打开列表的祖先经 `:has()` 提到 `z-index:80`；桌面与 430px 真实鼠标选项命中全部通过。
- 主题与素材：明暗主题仅 DSH Token；四张真实截图与双语预览随极简界面重新生成。

### 产品名调整（Easy-Search）验收

- 原因：最初 `0003-panel-and-brand.md` 把作者署名“小洋”写进产品名属于个人品牌选择，不是 DSH 平台、免费能力或技术要求。用户要求直接叫 `Easy-Search` 后，Decision `0007-easy-search-product-name.md` 记录改名理由、范围与兼容边界，并在 `0003` 标注后续变更。
- 统一范围：中英文控制面板标题、侧栏入口、插件摘要、双层 locale 标题、斜杠命令帮助、插件注册与抓取提供方显示标题、中英文模型提示、README/详情/规格/使命、Banner、两版预览 SVG、四张真实截图全部改为 `Easy-Search`，不再保留旧显示名或中英文两套署名式品牌。
- 保留边界：`package.json.author`、`LICENSE` 版权、双语 README 许可证行与 Banner 底部署名继续保留作者“小洋 (shi-YangYang)”；技术标识 npm 包名/仓库/插件 ID `dsh-easy-search`、命名空间 `easy-search`、命令 `/easy-search` 与 `/easy-search-engine`、`EASY_SEARCH_*` 环境变量及缓存目录不变，避免破坏已有安装、配置、链接与命令。
- 实机验证：隔离 DSH Web 中英文面板标题与侧栏均为 `Easy-Search`，中文显示“已经准备好了”、英文显示“You're all set / Start / Advanced / Try a search”；插件列表、详情标题与英文宿主列表均为新名；真实调用中英文 `buildSystemPrompt` 的标题与面板称呼均为 `Easy-Search`；控制台与页面错误为 0。
- 扫描结果：全部跟踪文本、SVG 与构建产物无残留旧显示名；仅作者/版权署名、上一轮验收作者记录及 Decision 0007 的历史说明/放弃方案引用旧称，均属允许语境。后端只改标题、提示字面量与注释，功能逻辑、桥接路由与配置结构不变。

## Validation

- Risk Level: S3
- Evidence Reviewed / Checks Performed:
  - `node --test tests/*.test.js`：**49 passed，0 failed，0 skipped**。
  - `node scripts/check.mjs`：通过；独立验收在 `/tmp` 副本的 17 组 helper/属性负向变体与两版旧推广脚注均被拒绝。
  - `node scripts/build-client.mjs` 连续两次：均生成 **907,820 bytes**；SHA-256 均为 `a6c4309c76cbbde729fe4fdcfa37cbb7313346dccb29f842ce66bcc59a2c0e48`；构建后工作区干净。
  - `npm pack --dry-run --ignore-scripts --json`：**79 个文件**，包大小 940,891 bytes，解包大小 2,117,042 bytes；包含构建客户端、四张截图、双语预览、双语 README、`THIRD_PARTY_NOTICES.md`、根 `LICENSE` 与 `src/client/beui/LICENSE`。
  - 独立验收 Agent 实机（隔离 DSH Web + Playwright）：完整回归 172 项断言 + 定向复验 27 项断言全部通过；覆盖快捷测试接线、策略保存/撤销、来源/工具/网页开关撤销、单来源测试与汇总语言、列表地址保存为数组、恢复默认二次确认及取消、三态首屏主操作唯一、一键接通恢复、五个下拉真实鼠标中心命中并选择、界面语言切换/撤销、1440×1040 与 430×900 无横向溢出、零 console/page error、无原生 select/textarea、10 个输入框高度 42px 不可缩放、最小可见字号 13px。
  - 独立验收代码扫描：中英文 `copy.ts` 各 129 个叶子键集合一致且无未使用键；11 个 `toolCopy` 键与 `TOOL_IDS` 对应；渲染文本和源码无残留解释性 helper 类/段落/副标题；四张截图为当前极简界面，双语预览文本与尺寸已核对。
  - 后端回归范围：`3f58fa5..2ed33aa` 对 `lib/`、`locale/`、`cordis.patch.yml`、`tests/`、`package.json`、`pnpm-lock.yaml` 无差异，未改免费范围、工具、桥接、缓存或原生接入生产逻辑。早期 DSH Desktop 0.3.0-rc.4 原生 `web_search` / `web_fetch` 实调成功记录仍有效。
  - Git：上一轮极简界面代码基线 `2ed33aa` 已推送至 `origin/main`；当时工作区干净。
  - 产品名调整复验（`012f6c0`）：`node --test tests/*.test.js` 49 pass；`node scripts/check.mjs` 通过；连续两次 `node scripts/build-client.mjs` 均为 907,643 bytes，SHA-256 均为 `be3affdccc2a6716e39e731d0a19237a2aef3821073a65c02cd8eac480d9849d`；`npm pack --dry-run --ignore-scripts --json` 为 79 个文件、928,424 bytes（解包 2,103,817 bytes）；独立验收 Agent 实机与全仓扫描结论 PASS，Required Rework 无。
  - 初代版本 v0.1.0（`78f4e5b`）：`package.json.version`、`lib/index.js` 的 `PACKAGE_VERSION`、`lib/core/bridge.js` 默认版本与 `tests/bridge.test.js` fixture 统一为 `0.1.0`；截图刷新后 Home 中英文与 Preferences 显示 `v0.1.0`（Tools 截图标题滚出视口，画面无版本变化）；`node --test tests/*.test.js` 49 pass；`node scripts/check.mjs` 通过；两次 `node scripts/build-client.mjs` 均 907,643 bytes、SHA-256 `be3affdccc2a6716e39e731d0a19237a2aef3821073a65c02cd8eac480d9849d`；`npm pack --dry-run --ignore-scripts --json` 为 `dsh-easy-search@0.1.0`、79 个文件、928,720 bytes（解包 2,104,014 bytes）。隔离 DSH Web 中英文界面实测标题 `Easy-Search`、版本 `v0.1.0`、无 console 报错。
  - 首方 UA 版本修复（`2611bdd`）：新增 `lib/version.js` 单一 `PACKAGE_VERSION="0.1.0"`，`lib/index.js` 再导出、`lib/core/bridge.js` 默认版本与 7 个文件 8 处出站 User-Agent 全部由该常量派生；实导 `PARALLEL_USER_AGENT` 为 `dsh-easy-search/0.1.0 (+https://github.com/shi-YangYang/dsh-easy-search)`，全 `lib/` 无硬编码自产旧版本或 `/1.0`。`scripts/check.mjs` 增加 package/version.js 对齐、index/bridge 取值来源、禁止硬编码自产 UA、UA 模板必须导入 PACKAGE_VERSION 的检查，并在 `/tmp` 副本负向验证两类错误均被拒绝。`node --test tests/*.test.js` 49 pass；`node scripts/check.mjs` 通过；两次构建 907,643 bytes、SHA-256 仍为 `be3affdccc2a6716e39e731d0a19237a2aef3821073a65c02cd8eac480d9849d`；最终 `npm pack --dry-run --ignore-scripts --json` 为 `dsh-easy-search@0.1.0`、80 个文件（新增 `lib/version.js`）、928,941 bytes（解包 2,104,695 bytes）。
  - npm 发布：在 `78f4e5b` 实际执行 `npm publish --access public` 并完成打包（`dsh-easy-search-0.1.0.tgz`，当时 79 文件，928.7 kB），但 npm 返回 `E404`（本机 token `npm whoami` 返回 `E401`，无发布权限），没有生成公开版本；最终 `2611bdd` 包含版本修复与 `lib/version.js`，需在有效 npm 发布凭据下重试，不虚报已发布。
  - 插件市场 PR：#24774 的 fork 分支 `add-dsh-easy-search` 已通过 GitHub contents API 更新 `data/plugins/shi-YangYang__dsh-easy-search.yml` 到 Easy-Search / 18 来源 / 11 工具描述（commit `e9f1c58521cc2fa89d8d6fe64e2dd2cfac38588c`）；PR 正文已更新并嵌入主图 `![Easy-Search control panel](https://raw.githubusercontent.com/shi-YangYang/dsh-easy-search/main/assets/screenshot.png)`（即 README/插件详情与 `screenshots.json` 第一张主图）。远端 main 的 `assets/screenshot.png` blob SHA 与本地一致（`4504cb3ca769e005575e9243d4a3a326f0a4997c`），`package.json@main` 为 `dsh-easy-search@0.1.0`。截至 2026-12-20T11:22Z CI check 为 IN_PROGRESS（随后仍以线上为准）；仓库创建于 `2026-12-19T15:45:41Z`，年龄门槛到 `2026-12-20T15:45:41Z` UTC 才满足，合并由维护者完成。
  - npm 登录与作用域包发布（`2211bd1`）：用户完成 npm 网页登录（`npm whoami` = `shi-yangyang`）及发布 OTP。首次带认证发布 `dsh-easy-search@0.1.0` 被 npm E403 拒绝，原因“Package name too similar to existing package dsh-easysearch”；按建议将 `package.json.name`、`cordis.patch.yml` 的插件行 name 与 client wrapper id 统一为 `@shi-yangyang/dsh-easy-search`，保持插件 id `easy-search`、命名空间、命令、环境变量与缓存路径不变；README/Check/Spec/Decision 0008 同步。再次完成 OTP 后 `npm publish --access public` 成功：registry 于 `2026-12-20T15:31:33Z` 接收、约 1.5 分钟后公开可查；`dist-tags.latest = 0.1.0`、MIT、80 文件、929,170 bytes、解包 2,105,242 bytes、shasum `1870311bc75a1f010639c00ad859371cdcde00a7`，tarball HTTP 200 且摘要一致；解包核对 package.json、cordis.patch.yml、client wrapper id、`lib/version.js`、四张截图与许可文件；在全新临时 DSH profile 执行 `dsh plugin --profile web add @shi-yangyang/dsh-easy-search@0.1.0` 退出 0 且依赖/ bundles 正确登记。
  - Desktop 旧别名迁移：用户截图显示页面同步失败（旧 profile 依赖 `dsh-easy-search` 请求 client module id `dsh-easy-search`，而 scoped 包 wrapper 为 `@shi-yangyang/dsh-easy-search`）。通过 `plugin_manager` `remove_bundle(dsh-easy-search)` 后 `install_bundle(@shi-yangyang/dsh-easy-search@0.1.0)` 成功；Desktop profile `package.json` 依赖与 `dsh.profile.bundles` 已改为 scoped npm 包，解析版本 0.1.0，web provider 仍 `easy-search`。隔离全新 npm profile 启动 DSH Web + Playwright 实测：侧栏出现 Easy-Search，打开面板显示 `Easy-Search / v0.1.0 / 已经准备好了`，无“插件未能完成同步”提示，console/page error 为 0。
  - 作用域包复验（`2211bd1`）：`node --test tests/*.test.js` 49 pass；`node scripts/check.mjs` 通过（含对包名、patch 行名、wrapper id 的校验，并在副本中对三种非作用域回退变异全部拒绝）；两次 `node scripts/build-client.mjs` 均 907,657 bytes、SHA-256 `201c151f8c44ebc0d4a298ef1a48d246627aff1506d096a2b7978dce1576be02`；`npm pack --dry-run --ignore-scripts --json` 为 `@shi-yangyang/dsh-easy-search@0.1.0`、80 文件、929,170 bytes（解包 2,105,242 bytes）；独立验收 Agent 验证公开 registry、tarball 80 文件逐字节一致、全新 DSH profile 安装与 PR 内容后结论 **PASS**。
  - 市场 PR 最终状态：#24774 在 head `6a9f979435cc554478278a36e7ab4953a23c0893` 上 `check`（`2026-12-20T17:05:06Z`）与 `Submission gate`（`2026-12-20T18:26:16Z`）均 SUCCESS；PR 于 `2026-12-20T19:46:03Z` 由 fkysly 合并（merge commit `bd823e037cffe8815fa693b82cc96890979df394`），`state=MERGED`。上游 `main` 的 `data/plugins/shi-YangYang__dsh-easy-search.yml` 已核对为 Easy-Search、18 免费来源/11 内置工具、tools 分类、GitHub raw icon 与中英文描述；市场 README 行由合并后工作流自动生成。

### DSH 0.4.0-rc.1 与 v0.1.1 适配验收（2026-12-27）

- **升级指南审核**：读取安装版 `@deepseek-ai/dsh@0.4.0-rc.1` 的升级索引，按 `v0.3.0-rc.4 → v0.4.0-alpha.1 → v0.4.0-alpha.2 → v0.4.0-alpha.3` 检查 41 项指南。插件实际使用 `ctx.web`、`ctx.settings`、`ctx.tools`、`ctx.systemPrompt`、`ctx.slots`、`ctx.inject`、`ctx.locale`、`commandUi`；Agent/LLM、压缩、Forge、Workspace/Session、CUA/PTC、Chat 转录宽度等变更不在其表面内。唯一需要迁移的实际接口是 Cordis 关联服务键：`lib/index.js` 的桥接认证上下文由 `connection.authentication` 改为 `connection:authentication`（`1cd4629`），属性访问和桥接鉴权行为保持不变；`scripts/check.mjs` 拒绝旧式 `remote.` / `connection.authentication` / `uiSession.` 字面量键（负向探针 exit 1）。
- **版本、依赖与文档**：`package.json`、`lib/version.js`、桥接默认版本、`tests/bridge.test.js` 统一 `0.1.1`；`engines.dsh` 与 `dsh.engines.dsh` 均为 `^0.4.0-rc.1`；开发依赖 `@deepseek-ai/dsh-tools@0.4.0-rc.1`、`@deepseek-ai/dsh-web-fetch-http@0.4.0-rc.1`、`@deepseek-ai/schemastery@^3.21.0`，锁定文件与 `pnpm-workspace.yaml` 同步；README 徽章与开发要求为 DSH 0.4.x，Decision 0009 记录迁移，README/Decision 版本措辞检查通过。
- **自动验证**：`node --test tests/*.test.js` **49 pass / 0 fail**；`node scripts/check.mjs` 通过（含 engines、旧服务键、README 0.3.x 与版本一致性检查）；连续两次 `node scripts/build-client.mjs` 生成 **907,657 bytes**，SHA-256 均为 `201c151f8c44ebc0d4a298ef1a48d246627aff1506d096a2b7978dce1576be02`；`npm pack --dry-run --ignore-scripts --json` 为 `@shi-yangyang/dsh-easy-search@0.1.1`、**80 文件**、**954,267 bytes**（解包 **2,127,816 bytes**），shasum `8bc472c72a0e755c7282df200280d6a6635f3bb5`，含 `lib/version.js`、四张 2880×2080 PNG 截图及中英文 README。
- **隔离 DSH 0.4 实机**：在全新 `DSH_HOME`/Web profile 使用 DSH Desktop `0.4.0-rc.1` 安装 tarball/link 均退出 0、无 `incompatible-version`；侧栏出现 Easy-Search，面板显示 `Easy-Search / v0.1.1 / 已经准备好了 / 已接通 / 10 个来源可用`。`GET /api/easy-search/state` 认证后 HTTP 200（未认证 401），返回 `version=0.1.1`、`engines=18`、11 个工具、`integration.fullyIntegrated=true` 且搜索/抓取均为 `easy-search`。点击“测试一下搜索”返回 HTTP 200 并显示“搜索正常，已经能找到结果。”；`/easy-search` 与 `/easy-search-engine` 命令在 0.4 菜单注册并可用；console/page error 为 0。四张截图均为真实 PNG、2880×2080，且均可见 `Easy-Search / v0.1.1`（tools 截图为展开“工具与配合”的完整首屏）。
- **独立验收返工闭环**：`reviewer13` 首轮 **FAIL**（P2 旧服务键、P3 tools 截图隐藏版本）→ `1cd4629` 修复；`reviewer14` 第二轮 **FAIL**（仅 README 开发要求 0.3.x 与 Decision 4.x 笔误，代码/截图/实机均通过）→ `f29531b` 修复；`reviewer15` 终验 **PASS**，明确无阻塞问题、Required Rework：无。
- **npm 发布与安装状态**：用户重新完成 npm 网页登录及发布 OTP 后，`npm publish --access public` 于 `2026-12-27T15:00:17Z` 发布 `@shi-yangyang/dsh-easy-search@0.1.1`；公开 registry `dist-tags.latest=0.1.1`，tarball HTTP 200、954,267 bytes、80 文件、解包 2,127,816 bytes，shasum `8bc472c72a0e755c7282df200280d6a6635f3bb5`、integrity `sha512-3penhj/+HuuMWos0EJxveFc8CDOh80MvP8+reoee7CTyQqCU3xcY7sSpWXbMx2yUwRLmeA0nB0EZa+fdb8N5RA==` 与本地 pack 一致；解包核对版本 `0.1.1`、engines `^0.4.0-rc.1`、`connection:authentication`、四张 2880×2080 截图和 `lib/version.js`。全新隔离 DSH `0.4.0-rc.1` profile 执行 `dsh plugin --profile web add @shi-yangyang/dsh-easy-search@0.1.1` 退出 0，确认从 npm 安装到 0.1.1。Desktop 经 `plugin_manager` 移除本地 link 后安装 `@shi-yangyang/dsh-easy-search@0.1.1`，返回 `enabled:true`、`application:applied`、`warnings:[]`；桌面 profile 依赖与安装包版本均为 0.1.1，工具恢复激活。Git 已推送至 `3936bf6`（本次文档提交后为新的 HEAD）。

### DSH 0.4.0-rc.2 与 v0.1.2 适配验收（2026-12-30）

- **版本与升级指南审核**：运行中的 `@deepseek-ai/dsh` 为 `0.4.0-rc.2`（安装位置为 `/Applications/DeepSeek Harness.app/Contents/Resources/app/dsh/node_modules/@deepseek-ai/dsh`）。升级索引以 `v<T>` 表示离开 vT 的相邻指南：包内没有 `v0.4.0-rc.1` 目录，未记录 rc.1→rc.2 的额外 Breaking；`v0.4.0-rc.2/new-text-file-permissions` 描述的新文本文件默认 `0644` 权限变更仅涉及 `write`/`apply_patch`/`ctx.fs.writeText`，插件不调用这些接口（使用 Node `node:fs` 的缓存/冷却/临时目录，自行管理权限），不受影响。
- **变更范围**：`package.json.version`、`lib/version.js`（`PACKAGE_VERSION`）、桥接默认版本与 `tests/bridge.test.js` fixture 统一 `0.1.2`；`engines.dsh` 与 `dsh.engines.dsh` 为 `^0.4.0-rc.2`；peerDependencies 对齐 `@deepseek-ai/dsh-settings`/`dsh-tools`/`dsh-web`/`dsh-web-fetch-http` `^0.4.0-rc.2` 与 Cordis `^4.3.0`、Schemastery `^3.21.0`；devDependencies 升级到 DSH tools/web-fetch-http `0.4.0-rc.2`；`pnpm-lock.yaml` 与 `pnpm-workspace.yaml` 供应链豁免同步；`scripts/check.mjs` 的精确 engines 断言改为 `^0.4.0-rc.2`。中英文 README、Spec、技术栈更新当前验证版本与兼容范围，新增 Decision 0010，Decision 0009 标注后续变更。`lib/index.js` 等业务代码、`client/client.js` 均未改（构建哈希不变）。
- **自动验证**：`node --test tests/*.test.js` **49 pass / 0 fail**；`node scripts/check.mjs` 通过；连续两次 `node scripts/build-client.mjs` 均为 **907,657 bytes**、SHA-256 `201c151f8c44ebc0d4a298ef1a48d246627aff1506d096a2b7978dce1576be02`；`npm pack --dry-run --ignore-scripts --json` 为 `@shi-yangyang/dsh-easy-search@0.1.2`、**80 个文件**、**954,425 bytes**（解压 **2,128,874 bytes**）、shasum `8fb7bad24db6c0c973a71672c0d0aaf292a5cee6`、integrity `sha512-ntPebrOqta9ymgWh1rHCMM/bi6Srjs71fMEYx24a2aaylqq4M3RI6XrvJ6tK24RtCN8gevav8VNCodfOlNAZqw==`；实际 tgz 安装到隔离 rc.2 profile 退出 0。
- **隔离实机（链接与 tarball）**：DSH `0.4.0-rc.2` 全新 `DSH_HOME` Web profile，启动后侧栏显示 Easy-Search，面板实际显示 `Easy-Search / v0.1.2 / 已经准备好了 / 已接通 / 10 个来源可用`；认证后 `GET /api/easy-search/state` HTTP 200（未认证 401），`version=0.1.2`、11 个工具、18 个引擎、`integration.fullyIntegrated=true`（搜索与抓取均 `easy-search`）；真实点击“测试一下搜索”返回 200 并显示“搜索正常，已经能找到结果。”；`/easy-search` 菜单同时列出 `easy-search` 与 `easy-search-engine`，选择后成功打开面板；全程 console/page/HTTP 错误为 0。四张截图均为真实 PNG、2880×2080，全部可见 `Easy-Search / v0.1.2`（tools 截图滚动位置 0，标题栏与 11 个工具首屏可见）。
- **独立验收**：`reviewer16` 审核 rc.2 指南、源码 diff、锁文件、四张截图、自动检查与独立隔离 rc.2 实机；Result **PASS**，Required Rework：无。回归提示：`check.mjs` 只精确锁定 engines 的 rc 版本，不锁定 README 中的精确 rc 版本；本次已人工核对文档一致。
- **npm 发布与安装状态**：用户重新完成 npm 网页登录及发布 OTP 后，`npm publish --ignore-scripts --access public` 打包 80 文件（954,425 bytes）并上传；npm registry 于 `2026-12-30T06:56:32.787Z` 发布成功，`dist-tags.latest=0.1.2`。公开 tarball `https://registry.npmjs.org/@shi-yangyang/dsh-easy-search/-/dsh-easy-search-0.1.2.tgz` 下载 HTTP 200、954,425 bytes、80 文件、解包 2,128,874 bytes，shasum `8fb7bad24db6c0c973a71672c0d0aaf292a5cee6`、integrity `sha512-ntPebrOqta9ymgWh1rHCMM/bi6Srjs71fMEYx24a2aaylqq4M3RI6XrvJ6tK24RtCN8gevav8VNCodfOlNAZqw==` 与本地 pack 一致；解包核对版本 `0.1.2`、engines `^0.4.0-rc.2`、`lib/version.js` 与截图。全新隔离 DSH `0.4.0-rc.2` profile 执行 `dsh plugin --profile web add @shi-yangyang/dsh-easy-search@0.1.2` 退出 0。Desktop profile 在失败尝试后恢复 npm `0.1.1` 作为可用状态；正式 npm `0.1.2` 发布后再次 `remove_bundle(@shi-yangyang/dsh-easy-search)` 并 `install_bundle(@shi-yangyang/dsh-easy-search@0.1.2)`，返回 `enabled:true`、`application:applied`、`warnings:[]`，工具恢复激活（未再出现旧路径缓存问题）。Git 已推送 `d1bab43`（本次文档提交后为新的 HEAD）。

## Issues

无阻塞代码缺陷；独立验收无其他真实功能缺陷。外部交付状态（最终状态，2026-12-21T02:26Z UTC 复核）：
- npm：**已发布** `@shi-yangyang/dsh-easy-search@0.1.0`（公开，latest=0.1.0，tarball HTTP 200，80 文件/929,170 bytes，shasum `1870311bc75a1f010639c00ad859371cdcde00a7`）；此前 E401/E404 为登录前凭据问题，E403 为无作用域名称近似问题，已按 npm 建议使用作用域包解决。历史非作用域 `dsh-easy-search` 未发布，无需使用。
- dsh-market：PR https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/24774 **已合并上架**（`MERGED` at `2026-12-20T19:46:03Z`，mergedBy `fkysly`，merge commit `bd823e037cffe8815fa693b82cc96890979df394`）；`check` 与 `Submission gate` 均 SUCCESS，数据条目已进入上游 `main`。
- DSH Desktop：旧本地 link 别名迁移已完成，Desktop profile 现安装 scoped npm 包 0.1.0；如果当前页面仍显示旧的同步错误条，点击“重试本页面同步”或刷新页面即可加载新模块。全新 npm profile 实机加载已验证正常。
- npm `0.1.1`：**已发布**并公开可下载，`dist-tags.latest=0.1.1`，tarball 与本地 pack 逐字节摘要一致；Desktop profile 已从本地链接切回正式 npm `0.1.1`，无需继续保留开发链接。
- npm `0.1.2`：**已发布**并公开可下载（`2026-12-30T06:56:32.787Z`，`dist-tags.latest=0.1.2`）；公开 tarball 摘要与本地 pack 逐字节一致，隔离 DSH rc.2 从 npm 安装成功，Desktop profile 已切换到正式 npm `0.1.2` 并启用，无待处理发布项。
- 外部免费引擎可能限流、反爬或调整接口；插件通过回退、冷却与诊断呈现降级，不将其视为全部实时可用保证。

## Regression Risks

- 三态首屏、语言切换及下拉中心命中目前由隔离浏览器验收脚本与静态 `check.mjs` 覆盖，尚未入库浏览器自动化；后续改折叠动画、overflow 或 Select 定位时需重跑真实鼠标命中。
- `check.mjs` 是静态启发式：能拦截已列旧 helper 类、直接 JSX `hint`/`summary` 赋值与旧推广脚注，但不能识别全新中性类名或间接变量传入的说明文案；本轮仓库不存在这种情况，后续评审需继续判断必要标签与说明文字边界。
- 下拉层级仍依赖目标 DSH 0.4.x / Chromium 110+ 的 `:has()`；当前真实命中正常。
- DSH 0.4 小版本仍可能调整关联服务键或客户端注入；每次升级须重读安装版升级指南、复验真实 DSH Web，不能仅依赖静态检查。
- `v0.4.0-rc.2/new-text-file-permissions` 属于 rc.2 之后变更，下次升级需复核文件权限表面；本插件未使用 `ctx.fs.writeText`。
- DSH 进程在插件原地换源/升级后可能保留旧虚拟存储解析路径；遇到仅 Desktop 热重载失败、隔离新进程正常时，重启桌面宿主清除模块缓存即可。
- 并发缓存边界：禁用前已发起、重新启用后才完成的在途搜索在低概率下可能写回缓存；当前需求路径已覆盖，如后续需要严格并发隔离可加入缓存策略代际号。
- npm 名称相似性策略、市场仓库侧 CI 队列与维护者合并不由插件代码控制；PR 过夜仍 open 时可查看审核状态。

## Required Rework
无。
