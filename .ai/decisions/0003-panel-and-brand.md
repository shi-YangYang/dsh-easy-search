# Decision: 独立控制面板与 Easy-Search 品牌

> 后续变更：产品显示名已由 `0007-easy-search-product-name.md` 统一为 `Easy-Search`；包名 `dsh-easy-search`、命令与作者署名保持兼容。

## Context

上游设置页信息密度高、含大量付费配置，不适合免费版本。用户要求「方便的控制搜索工具方法」的控制面板，并要求全部替换成自己的品牌 IP 后发布到 dsh-market。

## Decision

- 使用 React + beUI 风格组件重写控制面板，设立「搜索」「工具」「偏好」三个页签，顶部常驻接入状态与保存/恢复操作。
- 入口包括侧栏 `Easy-Search`、`/easy-search`、`/easy-search-engine`、插件详情页与行配置页。
- 品牌统一为 `dsh-easy-search` / 「Easy-Search」，原创 SVG 图标、Banner、详情图与真实界面截图。
- 市场发布以 GitHub 仓库 + npm 包为来源，向 dsh-market 的收录列表提交 PR。

## Consequences

界面更轻、更聚焦；旧上游配置不会自动迁移除提供方 id 外的设置；品牌素材全部自制。
