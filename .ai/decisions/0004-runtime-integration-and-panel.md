# Decision: 原生接管、抓取层级与控制面板实现

> 后续变更：DSH 0.4.0-rc.1 升级后已复验相同的 `ctx.web`、`ctx.settings`、`ctx.tools`、`ctx.slots` 接口与面板接入，见 `0009-dsh-0.4-upgrade.md`。

## Context

DSH 0.3.0-rc.4 的 `web` provider 选择保存在 volatile config ref 中，写入必须经过
`settings.mutate`；而插件启动/重载本身位于 HMR 事务内，直接写入会被
`HMR transactions cannot be nested` 拒绝。同时插件需要在不暴露密钥的前提下提供
认证的控制面板桥，并让工具箱模式的非 volatile 开关持久化。

## Decision

- 搜索 provider 与抓取 provider 都以 `easy-search` 注册；注册与释放由 `ctx.effect` 管理。
- 初始自动接管只在当前值为空、出厂默认或旧版值（`ddg` / `http` / `fs-quality-fetch`）时执行，
  并写入 `web.searchProvider` / `web.fetchProvider`。显式选择的其他提供方保持不变。
- 面板中任何一次显式搜索/抓取选择都会先把本插件配置的 `webIntegration` 持久化为 `false`，
  再改 `web` 配置；因此“交还原生”在插件重载与 DSH 重启后仍保持原生。恢复默认保留该标志，
  不会重新接管用户显式选择；重新接入仍通过面板显式操作。
- 接管写入通过当前 HMR 服务的 `executing.exit` 跳出启动事务后再调用 `settings.mutate`；
  若宿主没有该内部字段则直接尝试并记录警告，不阻塞插件加载。
- 抓取链路为 DSH 原生 `HttpFetchProvider` → 本机 Chrome/Edge 无头渲染 → 可选 Parallel 官方匿名
  `web_fetch` MCP 兜底。真实 4xx/5xx 原生结果原样返回，不会被改写为 200；浏览器输出截断标志如实透传。
- 浏览器兜底强制走本机回环防护代理（`browser_guard.js`）：每个 `CONNECT` 与 HTTP 请求先解析并校验
  全部地址为公网（或显式允许的 fake-IP 段），再连接已校验的 IP 字面量，防 DNS rebinding；Chromium
  禁用隐式回环绕过，重定向作为新代理请求逐跳校验。Parallel 仅处理通过公网校验且无查询串的 URL。
- 面板桥位于 `/api/easy-search/*`，每个请求经过 Host/Origin 围栏和 DSH `connection` 认证；
  未取得连接服务时返回失败关闭（fail closed）。
- volatile 设置通过 `settings.mutate` 保存并立即生效；非 volatile 的工具箱开关通过
  `configEditor.edit` 写入 profile 配置后由 Loader 重载插件。面板状态合并 resolved config 与
  volatile descriptor，避免只读投影遗漏非 volatile 字段。
- `research` 与 `cache_search` 各自注册独立 effect，可分别开关。SQLite 正文缓存遵循 `cache` /
  `cacheTtl`（0–60 分钟）；`cacheSize` 统计保留窗口内的正文条目，清空操作同时删除 SQLite 正文与
  搜索内存缓存。搜索 LRU 在读取时按当前 `cacheTtl` 校验条目年龄，缩短 TTL 立即失效；禁用缓存时
  清空旧条目，重新启用后不会复用禁用前的响应。该生命周期由搜索服务 `syncCachePolicy` 承担：
  插件监听 `settings/document-updated`，控制面板保存/重置后也立即调用；因此即使禁用期间没有
  发生任何搜索，重新启用后的下一次搜索也必然 miss。
- 面板使用 vendored BeUI 组件与 DSH 主题 Token，源码在 `src/client/`，构建产物 `client/client.js`
  入库以便直接加载。

## Reason

保持 DSH 原生工具体验与用户显式选择；让运行时接管在 HMR 环境下可靠；避免任何 API Key 或凭据访问；
让面板修改即时生效并可回滚。

## Alternatives

- 用 bundle patch 静态改写 `web` 配置：会覆盖用户显式选择，放弃。
- 注册旧 provider id 别名：会污染 provider 列表并与旧插件冲突，放弃。
- 把工具箱做成 volatile 并在运行时反复注册/卸载全部工具：复杂度高且可能产生瞬时半注册状态，放弃。

## Consequences

初始接管依赖 DSH HMR 服务的 `executing` 运行时字段；若未来宿主移除该字段，首次接管可能只记录警告，
用户仍可在面板中点击“接入 Easy-Search”完成切换。工具箱切换会触发一次插件重载，面板会自动恢复；
由于手动选择已先持久化 `webIntegration: false`，重载不会重新覆盖“交还原生”的选择。
