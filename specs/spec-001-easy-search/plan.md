# Plan

## 范围

从上游仓库移植免 Key 引擎与免费工具能力，重构为模块化 Host、原生 `ctx.web` 提供方、认证设置桥和独立 React 控制面板。分阶段提交，最后发布。

## 实施步骤

1. 初始化治理结构与品牌基线。
2. 构建搜索引擎层：公共工具、18 个引擎、引擎目录与路由策略。
3. 构建搜索服务与抓取服务，接入 DSH `ctx.web`，实现安全接管和原生设置页融合。
4. 注册长尾工具：`advanced_search`、`multi_search`、`weather`、`video_search`、`platform_search`、`free_search_test`、`research`、`cache_search`、`domain_search`、`scholar_fulltext`、`scholar_citations`、`extra_search`。
5. 实现 Host 状态桥与 React 控制面板、命令、插件页入口。
6. 补充品牌素材、详情页、中英文 README 与真实截图。
7. 测试、安装到 DSH、验证工具和 UI，完成独立验收并修复。
8. 推送、npm 发布与 dsh-market 收录 PR。

## 模块与数据流

- Client 面板 → `/api/easy-search/*` → Host 桥（认证校验）→ 设置/状态操作 → `easy-search` 配置（volatile）与 `web` 提供方选择。
- 原生 `web_search` → `ctx.web.search` → `easy-search` provider → 搜索服务（路由→并发/串行→质量门控→净化）→ `WebSearchResult`。
- 原生 `web_fetch` → `ctx.web.fetch` → `easy-search` fetch provider → DSH `HttpFetchProvider` → 本机浏览器 → 可选 Parallel 无 Key。
- 长尾工具 → 搜索服务/抓取服务/垂直引擎 → 结果文本与结构化输出。

## 接口变化

- 新增 npm 包 `@shi-yangyang/dsh-easy-search`（初版计划用非作用域名；因 npm 名称近似策略改为作用域包，见 Decision 0008），入口导出 `apply`、`inject`、`Config`、`name`。
- 新增提供方 id `easy-search`（搜索与抓取两个独立注册表）。
- 新增配置命名空间条目 `id: easy-search`；插件行 `name` 与发布包一致，初版计划用 `dsh-easy-search`，最终为 `@shi-yangyang/dsh-easy-search`（见 Decision 0008）。
- 新增命令 `/easy-search`、`/easy-search-engine`。
- 新增 HTTP 桥 `/api/easy-search/*`。

## 测试计划

- 纯函数测试：引擎路由、时间解析、去重、评分、配置归一化、桥接参数校验。
- 引擎测试：用本地 HTTP stub 或函数注入验证 18 个 runner 注册与错误分类。
- 原生融合测试：模拟 `ctx.web` 注册、接管决策、显式提供方保护。
- 工具测试：输出 schema 合规、禁用开关、工具箱映射。
- Client 构建测试：语法解析、打包文件清单、主题 Token 与指纹扫描。

## 风险与回滚

- 外部免费服务可能限流或改版：保留回退链与冷却，测试不依赖真实网络。
- 与原上游插件同时安装会冲突：README 给出卸载/停用旧插件步骤；提供方注册冲突时快速失败并提示。
- 覆盖用户提供方：接管前检查当前选择，显式提供方不覆盖；面板可一键交还原生默认。
- 发布失败：本地可随时 `plugin_manager install_bundle` 安装工作区目录；npm 凭据失效时记录证据并完成 GitHub 与市场 PR。
