# Acceptance

## Result
PASS

独立验收记录：首轮验收 FAIL（原生选择持久化、工具独立开关、缓存语义、浏览器 SSRF、残留指纹、Token 与本地化素材），经多轮返工后由独立验收 Agent 复验 `be42c3c` 给出 PASS。用户随后反馈“组件不是基于组件库二次开发、输入框还能自定义大小、排版小字多、不够小白化”，界面与交互在 `c839f36`、`42afefd`、`68c1ac6` 重构；独立验收 Agent 在 `68c1ac6` 实测发现下拉菜单被折叠分组裁切等 4 项问题，返工提交 `0224485` 修复后，由新的独立验收 Agent 在最终代码基线 `0224485` 复验，结论 **PASS**（无阻塞缺陷，Required Rework：无）。其后仅将 BeUI 许可证纳入发布文件并同步文档措辞，已重新核对发布内容。

## Spec Coverage

| 验收项 | 结果 | 证据 |
| --- | --- | --- |
| F1 免费引擎 | 通过 | 18 个免 Key 引擎在目录中注册；无付费引擎、API Key 字段、凭据服务访问或付费客户端；路由、回退、冷却、去重、质量门控与免费范围测试通过。本轮仅把引擎中英文说明改为白话，未改引擎实现或默认列表。外部免费服务可能限流或改版，不将全部 18 源的实时可达作为保证。 |
| F2 工具方法 | 通过 | 11 个内置工具 + 原生 `web_search` / `web_fetch`；`research` 与 `cache_search` 各自独立注册、可单独关闭与恢复；工具箱模式与 `extra_search` 分发有测试。UI 工具说明与最终工具列表一致，站内搜索只列 GitHub、V2EX、B 站、Reddit 等实际支持的平台。 |
| F3 原生融合 | 通过 | `easy-search` 注册为搜索与抓取 provider；首装仅接管未设置/出厂/旧值；面板显式选择先持久化 `webIntegration:false`，重载后仍保持原生；真实 4xx/5xx 原样返回；浏览器兜底强制经过回环防护代理，逐跳校验并连接已验证 IP，禁用隐式回环绕过；Parallel 仅处理已校验、无查询串 URL。本轮“一键接通”实机验证可把搜索和网页读取都切回 Easy Search。 |
| F4 控制面板 | 通过 | 两页签：“开始使用”默认页只展示准备状态、可用来源数量、原生接入状态、一个主操作（测试一下搜索或一键接通）与四条对普通用户说明的内置策略；零个可用来源时显示“还没有可用的搜索来源”和引导按钮，不再误报就绪。“高级设置”含六个默认收起的折叠分组（搜索方式、搜索来源、工具与配合、日常偏好、网页读取与缓存、专家选项），原有模式、来源与备用顺序、11 项工具、精简工具列表、安全搜索、Bing 地区、语言、并发/结果数/预算、缓存与清空、实例、代理、浏览器路径、屏蔽域名和恢复默认全部可达；恢复默认为二次确认；保存/撤销只在有改动时出现。 |
| F4 组件库与排版 | 通过 | `src/client/components.tsx` 是唯一项目 UI 封装层，统一封装并导出 BeUI Button/Input/Tabs/Select + Radix Switch/RadioGroup/Collapsible；`App.tsx`、`PluginSummary.tsx` 与各分组只从 `components.js` 取 UI，不直接导入 `beui/`。全项目 TSX 无原生 `button/input/textarea/select`、无 `size="sm"`；运行态无 textarea/原生 select，所有输入走 BeUI Input 固定规格，无 style/className/height/field 尺寸覆盖或拖拽缩放。手写 CSS 无固定颜色，字号下限 13px，主线说明 14.5–15.5px；1440×1040 与 430×900 实测无横向溢出、无控制台错误。 |
| F5 品牌与发布 | 通过（开发与 GitHub 交付） | MIT，作者小洋 (shi-YangYang)，品牌素材、双语详情、双语 README、四张新界面真实截图、`screenshots.json`、英文截图与两版新预览图完整；英文 README/详情引用英文真实界面。`npm pack --dry-run --ignore-scripts --json` 为 79 个文件，包含构建后的客户端、四张截图、双语 README、`THIRD_PARTY_NOTICES.md`、根 `LICENSE` 与 `src/client/beui/LICENSE`。GitHub `main` 已推送；npm 与市场收录受外部条件阻塞，见 Issues。 |

### 下拉裁切返工闭环

- 根因：BeUI `SelectContent` 是字段内绝对定位面板而非 Portal；旧样式给折叠分组及内容设置 `overflow: clip/hidden` 并形成裁切，导致高级设置中多个下拉列表只露出几行，选项中心被后续分组遮挡，鼠标会误点分组标题。
- 修复：折叠分组与内容区域改为 `overflow: visible`；打开的分组提升到 `z-index: 5`，包含打开列表（`role=listbox[aria-hidden="false"]`）的祖先分组通过 `:has()` 提升到 `z-index: 80`，保证多个分组同时展开时菜单仍在最上层；折叠本身仍由 Radix Collapsible 管理，未改组件库的定位契约。
- 独立复验：1440×1040 与 430×900 下，六个分组全部展开，真实鼠标逐项打开并选中结果过滤（3 项）、搜索语言（8 项）、界面语言（3 项）、搜索地区 Bing（11 项）、给模型的说明语言（2 项）及优先级叠层 “搜索方式→固定优先来源”（11 项）；每个选项的中心与上下左右五点 `elementFromPoint` 全部命中自身，菜单矩形完整落在视口内，选中后触发按钮更新且 `aria-hidden=false` 列表归零。实际选中严格过滤、한국어、English、ru-RU、简体中文、DuckDuckGo，均成功，界面语言选 English 后即时切换并可撤销回中文。

### 关键返工闭环

- 原生“交还原生”在插件重载与重启后不再被自动接管：新增 `manualProviderSettingsOps`、`planAutoIntegration`、`resetOps` 保留手动标志，并补桥接调用顺序测试与隔离 DSH 重载实测。
- 搜索 LRU 按当前 `cacheTtl` 校验 `createdAt`；禁用缓存或 `cacheTtl:0` 时清空并记住状态，重新启用再次清空；`settings/document-updated`、桥接 `/save`、`/reset` 均触发 `syncCachePolicy`，覆盖“禁用期间零搜索”的路径。
- SQLite 正文缓存读取 `cache` / `cacheTtl`（0–60 分钟），`cacheSize` 统计保留窗口内正文条目，清空/重置同时清理 SQLite 与搜索 LRU；修复了过期的 `Date.now` 调用。
- 浏览器兜底增加 `browser_guard.js` 回环代理与逐跳校验；SSRF 分类器拒绝 `::127.0.0.1`、`::7f00:1` 及展开的 IPv4-compatible IPv6 形式。
- 删除未使用的付费 MCP 传输、旧工程注释和源指纹；增强 `scripts/check.mjs` 的代码级凭据扫描、legacy 解析检查、双语素材/工具计数与 README 规则。
- 组件库与小白化：新增 Radix primitives 并在 `components.tsx` 统一封装；Input 固定规格、移除 textarea/原生控件手写样式与 `sm` 按钮；以“开始使用 / 高级设置”替换旧三页签，旧 SearchTab/ToolsTab/PrefsTab 删除；六个高级分组默认折叠，恢复默认移到高级底部并二次确认；页头保存/撤销仅在 dirty 时出现。
- 自动约束：`scripts/check.mjs` 固化字号 ≥ 13px、禁止手写 input/textarea/toggle 与 resize、核对 BeUI Button/Tabs/Select/Input 与三个 Radix 绑定、禁止封装层外直接导入 BeUI、禁止 `<Input>` 的 style/className/height/field 覆盖、禁止项目 TSX 原生控件与 `size="sm"`；独立验收在 `/tmp` 副本对六类变异逐一验证均被拒绝，仓库原样通过。
- 文案与素材：首屏/无来源/工具箱/网络说明等中英文同步白话化；引擎说明去掉 MCP、HTML、配额等术语；内嵌摘要由 `web_search/web_fetch` 改为“DSH 搜索/网页读取”；`platform_search` 移除不存在的知乎并经过实际平台列表核对；双语预览 SVG 与四张真实截图重拍，视觉层级清楚。

## Validation

- Risk Level: S3
- Evidence Reviewed / Checks Performed:
  - `node --test tests/*.test.js`（Node v24.24.0）：**49 passed, 0 failed, 0 skipped**。覆盖免费引擎目录、路由、工具、桥接持久化、缓存、SSRF、浏览器防护、原生接管与恢复。
  - `node scripts/check.mjs`：通过（清单、locale、素材、bundle、免费范围、UI 组件边界、字号与 README 契约）。独立验收对六类负向变异均拒绝。
  - `node scripts/build-client.mjs` 连续两次：产物字节一致；最终代码基线 `0224485` 的 `client/client.js` 为 943,386 bytes，SHA-256 `3ee42738499439ef589b2b2b742bc85b8c6b249140ac80bd92e89db5dc1a220b`；构建后工作区干净。
  - `npm pack --dry-run --ignore-scripts --json`：79 个文件，包大小 1,738,216 bytes，解包 2,954,124 bytes；包含 `client/client.js`、四张截图、`screenshots.json`、双语 README、`THIRD_PARTY_NOTICES.md`、根 `LICENSE` 与 `src/client/beui/LICENSE`。
  - 独立验收 Agent 在隔离 DSH Web + Playwright 实机（1440×1040 与 430×900）：核对首屏无可见配置控件、六分组默认关闭、零来源状态、六组全部展开与 6 个下拉真实鼠标命中/选择、界面语言切换与撤销、优先级叠层、控制台 0 错误/警告、横向无溢出；并核对四张新截图与 Tools 截图文案。
  - 首轮阶段已验证 DSH Desktop 0.3.0-rc.4 实机插件接入与真实 `web_search` / `web_fetch` 成功；本轮只改客户端 UI、引擎描述与文档，未改免费范围、工具、缓存、SSRF 或原生接入后端逻辑，Desktop 插件已重新启用以加载最新代码。
  - Git：最终代码与文档提交推送至 `origin/main`；工作区干净。

## Issues

无阻塞代码问题。外部交付状态（2026-12-20T07:58Z 查询）：
- npm：此前 `npm whoami` 返回 E401、`npm publish --access public` 返回 E404（无发布权限），`dsh-easy-search@1.0.0` 尚未发布；需有效发布权限后重试。
- dsh-market：精选仓库 PR https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/24774 状态 `OPEN`、`MERGEABLE`，`mergeStateStatus=UNSTABLE`；`PR check` 为 SUCCESS，`Submission gate` 为 FAILURE（本轮无法读取失败日志，原因未核实）。仓库创建于 2026-12-19T15:45:41Z，24 小时年龄门槛在 2026-12-20T15:45:41Z 才达到，当前尚未满足；需在门槛满足后由仓库侧重跑/复核，不属于插件代码失败。
- 外部免费引擎可能限流、反爬或调整接口；插件通过回退、冷却与诊断呈现降级，不将其视为全部实时可用保证。

## Regression Risks

- 下拉层级依赖 `:has()`；目标 DSH 0.3.x / Chromium 110+ 支持，旧浏览器会退化为仅靠打开分组的 `z-index: 5`，在后续分组也展开时可能重新遮挡；若未来 BeUI 为 Select 引入 Portal，可去掉该层级规则但需重跑真实命中测试。
- 界面交互目前主要由隔离浏览器验收脚本与静态 `check.mjs` 覆盖，没有入库的浏览器自动化菜单命中测试；后续调整折叠动画、overflow 或 Select 定位时需再验证桌面与 430px 真实点击。
- 并发缓存边界：禁用前已发起、在重新启用后才完成的在途搜索在低概率下可能写回缓存；当前需求路径已覆盖，如后续需要严格并发隔离可加入缓存策略代际号。
- 外部 npm 凭据、市场仓库年龄门槛与仓库侧 gate 不由插件代码控制。

## Required Rework
无。
