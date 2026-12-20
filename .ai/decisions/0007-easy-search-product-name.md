# Decision: 产品显示名改为 Easy-Search，去掉署名式前缀

## Context

> 后续变更：npm 注册表因与现有 `dsh-easysearch` 名称近似而拒绝非作用域 `dsh-easy-search`（E403）；Decision 0008 将 npm 发布名改为 `@shi-yangyang/dsh-easy-search`，GitHub 仓库、插件 ID、命令与命名空间仍保持下文约定。

用户询问为什么产品叫“小洋 Easy Search”，并指出直接叫 `Easy-Search` 即可。复查历史：`0003-panel-and-brand.md` 当初把作者署名“小洋”写进产品名，是为了做个人品牌区分；这不是 DSH 平台、免费能力或技术上的要求。控制面板标题、侧栏、插件摘要、插件市场标题、命令帮助和文档都沿用了这个前缀，增加了不必要的个人标签。

## Decision

- 所有用户可见产品名统一为 **`Easy-Search`**（英文与中文界面同形），包括控制面板标题、侧栏入口、插件内嵌摘要、插件市场/详情标题、斜杠命令帮助、插件注册与抓取提供方显示标题、模型提示中的面板称呼、README/详情/规格/决策/素材与截图。中英文界面不再分别写成“小洋 Easy Search”或“Easy Search by 小洋”。
- 作者身份保留为署名与法律信息，而不作为产品名：`package.json.author`、`LICENSE` 版权行、README 许可证行继续写“小洋 (shi-YangYang)”，Banner 底部署名和第三方声明中的权利人不改；`scripts/check.mjs` 对作者与许可证权利人的校验继续有效。
- 技术标识保持不变，避免破坏已有安装、市场提交、链接与命令：npm 包名 `dsh-easy-search`、仓库名、插件 ID `dsh-easy-search`、配置命名空间 `easy-search`、命令 `/easy-search` 与 `/easy-search-engine`、`EASY_SEARCH_*` 环境变量和缓存目录均不改。
- README 首行标题保留包名并显示 `# dsh-easy-search — Easy-Search`，中英文简介分别与新的包描述一致；`scripts/check.mjs` 中英文简介契约同步为新的 `Easy-Search` 文案；Banner、预览 SVG、四张真实界面截图重新生成/更新，不再出现旧产品名。

## Reason

产品名应当描述产品本身，而不是作者。`Easy-Search` 更直接、便于搜索和记忆，中英文可以共用同一名称，也避免在侧栏和截图中产生两个不同品牌。保留技术包名与命令是兼容性选择，不影响用户看到的名字。

## Alternatives

- 保留“小洋 Easy Search”只改 README：与用户期望不符，且仍会让侧栏和截图出现个人署名，放弃。
- 连 npm 包名和命令一起改成 `easy-search`：会改变安装标识、已有链接、配置命名空间和市场提交，收益仅为外观，放弃。
- 去掉所有作者信息：许可证和版权归属应保留，作者署名不等于产品名，放弃。

## Consequences

- 用户界面、商店标题、提示词中的控制面板名称与文档统一为 `Easy-Search`；旧名仅保留在历史决策说明和作者版权/署名语境中。
- 由于 npm 包名仍是 `dsh-easy-search`，安装命令与 `/easy-search` 命令不变；文档会同时说明包名是技术标识、显示名是 `Easy-Search`。
