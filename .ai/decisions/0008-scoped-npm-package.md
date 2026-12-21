# Decision: npm 发布名改为作用域包 `@shi-yangyang/dsh-easy-search`

## Context

用户登录 npm 并完成发布二次认证后，`npm publish --access public` 首次真正到达 registry；npm 以 `E403` 拒绝非作用域名称 `dsh-easy-search`，原因是“Package name too similar to existing package dsh-easysearch”，并建议改为作用域名称 `@<scope>/dsh-easy-search`。此前失败是 E401/E404 token 问题，与包内容无关；本次是 npm 的名称相似性策略。

## Decision

- `package.json.name` 改为 `@shi-yangyang/dsh-easy-search`，版本保持初代 `0.1.0`，继续以 `--access public` 发布。
- `cordis.patch.yml` 中插件行 `name` 同步为该作用域包名（DSH bundle 要求模块名与 package name 一致）；插件实例 `id: easy-search`、配置命名空间 `easy-search`、命令 `/easy-search` / `/easy-search-engine`、环境变量与缓存目录不变。
- `scripts/build-client.mjs` 已从 `package.json.name` 生成 `window.__ModuleLoader__.load` 的 `id`；`scripts/check.mjs` 改为校验作用域包名、patch 行名与客户端封装 id，保持三者一致。
- GitHub 仓库、产品显示名 `Easy-Search`、图标/README/截图、UA 产品标识 `dsh-easy-search` 与作者版权不变。README 安装命令改为 `dsh plugin --profile desktop add @shi-yangyang/dsh-easy-search`，并说明 npm 作用域与仓库/命令技术标识的区别。
- 市场 PR 条目仍以 GitHub 仓库 URL 为准；npm 发布成功后更新 PR 正文说明 npm 包名（若市场侧有 npm 映射，从其自动识别/官方说明，不修改无关条目）。

## Reason

npm 的相似名称保护不接受 `dsh-easy-search`，但 `@shi-yangyang/dsh-easy-search` 可用且与原仓库名、插件 ID 保持明显对应；公开作用域包仍然可被 `dsh plugin add` 和用户正常安装，不需要更换 GitHub 仓库或命令。

## Alternatives

- 改名成其他非作用域名称（如 `easy-search-dsh`）：仍可能接近已有包且改变品牌对应关系，放弃。
- 用已存在的相似包：不是本项目资产，放弃。
- 不上 npm 只保留 GitHub 安装：市场条目可收录但失去预构建 npm 安装体验，且不符合用户明确要求，放弃。

## Consequences

- npm 页面、安装命令与文档使用 `@shi-yangyang/dsh-easy-search`；产品标题仍为 Easy-Search，仓库名仍为 `dsh-easy-search`。
- DSH 本地 link profile 若旧安装以非作用域名登记，需要按新包名重新 link/安装后才能通过 npm 同款入口加载。实际升级中 Desktop 旧依赖别名 `dsh-easy-search` 请求旧 client module id 而报 `loaded without registering "dsh-easy-search"`；已通过 `plugin_manager` 移除旧别名并从 npm 安装 `@shi-yangyang/dsh-easy-search@0.1.0` 迁移 profile，隔离 npm profile 实机加载验证正常。
- npm 首次公开发布时因名称近似策略拒绝非作用域名称；最终以作用域包 `@shi-yangyang/dsh-easy-search@0.1.0` 发布成功，市场 PR #24774 随后合并上架。
