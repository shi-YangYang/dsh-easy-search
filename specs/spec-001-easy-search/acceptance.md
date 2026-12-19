# Acceptance

## Result
PASS

独立验收记录：首轮验收 FAIL（原生选择持久化、工具独立开关、缓存语义、浏览器 SSRF、残留指纹、Token 与本地化素材），经多轮返工后，最终由新的独立验收 Agent 复验 `be42c3c` 并给出 PASS。

## Spec Coverage

| 验收项 | 结果 | 证据 |
| --- | --- | --- |
| F1 免费引擎 | 通过 | 18 个免 Key 引擎在目录中注册；无付费引擎、API Key 字段、凭据服务访问或付费客户端；路由、回退、冷却、去重、质量门控与免费范围测试通过。外部免费服务可能限流或改版，不将全部 18 源的实时可达作为保证。 |
| F2 工具方法 | 通过 | 11 个内置工具 + 原生 `web_search` / `web_fetch`；`research` 与 `cache_search` 各自独立注册、可单独关闭与恢复；工具箱模式与 `extra_search` 分发有测试。 |
| F3 原生融合 | 通过 | `easy-search` 注册为搜索与抓取 provider；首装仅接管未设置/出厂/旧值；面板显式选择先持久化 `webIntegration:false`，重载后仍保持原生；真实 4xx/5xx 原样返回；浏览器兜底强制经过回环防护代理，逐跳校验并连接已验证 IP，禁用隐式回环绕过；Parallel 仅处理已校验、无查询串 URL。 |
| F4 控制面板 | 通过 | React + vendored BeUI 三页签（搜索/工具/偏好），明暗主题仅用 DSH 语义 Token；手写样式无固定颜色且所有 `--es-*` 变量有定义；`.es-root` 仅使用主题变量；保存、引擎测试、原生接入切换、工具开关、工具箱模式、偏好与恢复默认在隔离 DSH Web 实机验证，430px 窄屏无横向溢出。 |
| F5 品牌与发布 | 通过（开发与 GitHub 交付） | MIT，作者小洋 (shi-YangYang)，品牌素材、双语详情、双语 README、四张真实截图、`screenshots.json` 与 `icon-180.png` 完整；英文 README/详情使用英文真实界面与英文预览图；发布检查覆盖 manifest/locale/素材/打包/免费范围/旧指纹/凭据代码/Token/README 契约。GitHub `main` 已推送；npm 与市场收录受外部条件阻塞，详见 Issues。 |

### 关键返工闭环
- 原生“交还原生”在插件重载与重启后不再被自动接管：新增 `manualProviderSettingsOps`、`planAutoIntegration`、`resetOps` 保留手动标志，并补桥接调用顺序测试与隔离 DSH 重载实测。
- 搜索 LRU 按当前 `cacheTtl` 校验 `createdAt`；禁用缓存或 `cacheTtl:0` 时清空并记住状态，重新启用再次清空；`settings/document-updated`、桥接 `/save`、`/reset` 均触发 `syncCachePolicy`，覆盖“禁用期间零搜索”的路径。
- SQLite 正文缓存读取 `cache` / `cacheTtl`（0–60 分钟），`cacheSize` 统计保留窗口内正文条目，清空/重置同时清理 SQLite 与搜索 LRU；修复了过期的 `Date.now` 调用。
- 浏览器兜底增加 `browser_guard.js` 回环代理与逐跳校验；SSRF 分类器拒绝 `::127.0.0.1`、`::7f00:1` 及展开的 IPv4-compatible IPv6 形式。
- 删除未使用的付费 MCP 传输、旧工程注释和源指纹；增强 `scripts/check.mjs` 的代码级凭据扫描、legacy 扫描、Token 解析检查、双语素材/工具计数与 README 规则。
- 预览素材修正为 11 个工具，并新增英文 `preview-en.svg`、英文真实截图与英文 README 引用；入库构建产物可复现。

## Validation

- Risk Level: S3
- Evidence Reviewed / Checks Performed:
  - `node --test tests/*.test.js`（Node v24.24.0）：**49 passed, 0 failed, 0 skipped**。
  - `node scripts/check.mjs`：通过。
  - `node scripts/build-client.mjs`：连续构建产物哈希一致；`client/client.js` 796,952 bytes，SHA-256 `ca91e614aa0037d761e38b2b936cc3f11039079b37d95f6c50cd63e227b752d5`。
  - `npm pack --dry-run`：通过；最终包约 1.9 MB、78 项文件，含四张截图、`screenshots.json`、双语预览与详情图；不含开发临时文件。
  - 独立验收 Agent 通过真实 `createBridgeRoutes` 路径注入时钟，验证 `/save cache:false` → 零搜索 → `/save cache:true` → 下一次 `miss`，以及 `cacheTtl:0 → 60` 和 `/reset` 路径；最终结论 **PASS**。
  - DSH Desktop 0.3.0-rc.4 实机：插件已安装启用并以 `searchProvider: easy-search` / `fetchProvider: easy-search` 运行；真实 `web_search` 与 `web_fetch` 调用成功；18 引擎、11 工具与免费范围实机/单元测试覆盖。
  - 隔离 DSH Web + Playwright：真实控制面板三页签、模式保存、引擎测试（Bing 返回 3 条）、工具开关、原生接入状态、工具箱模式重载、偏好与恢复默认、430px 窄屏检查、中英文界面与截图验证；控制台无错误/警告（除外部受限站点的预期提示）。
  - Git：本地 `main`、远端 `origin/main` 已核验一致；最终验收后工作区干净。
- 首轮独立验收：FAIL；返工后第二轮复验：发现缓存禁用惰性清空问题，再次返工；第三轮独立验收：PASS。

## Issues

无阻塞代码问题。外部交付状态：
- npm：本机凭据 `npm whoami` 返回 E401，`npm publish --access public` 返回 E404（无发布权限），故 `dsh-easy-search@1.0.0` 尚未发布到 npm；需更新有效 npm 凭据后重试。
- dsh-market：已向精选收录仓库提交 PR https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/24774 （open / mergeable）。该仓库 CI 尚为 `queued`；仓库创建于 2026-12-19T15:45:41Z，未满 24 小时，预计需在 2026-12-20T15:45:41Z 后通过仓库年龄门槛并等待维护者复核。
- 外部免费引擎可能限流、反爬或调整接口；插件通过回退、冷却与诊断呈现降级，不将其视为全部实时可用保证。

## Regression Risks
- 并发边界：禁用前已发起、在重新启用后才完成的在途搜索在低概率下可能写回缓存；当前需求路径“写入完成 → 禁用 → 零搜索 → 重开”已覆盖，后续如需严格并发隔离可加入缓存策略代际号。
- 外部 npm 凭据与市场仓库年龄门槛不由插件代码控制。

## Required Rework
无。
