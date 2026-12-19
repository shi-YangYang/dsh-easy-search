# Decision: 只保留免费能力并通过原生 Web 接缝融合

## Context

上游提供大量需 Key/付费引擎与付费抓取层，并会通过改写 `web.searchProvider` 让 DSH 原生搜索退居幕后。用户要求保留全部免费方法、删除全部付费 API，并与 DSH 原生搜索做好融合。

## Decision

- 只保留 18 个免 Key 搜索引擎；完全删除所有 Key 字段、凭据中心调用、付费引擎、付费扩展、模型内置搜索、DeepSeek 付费搜索/抓取层和 X（需付费 Grok CLI）平台。
- 注册 `easy-search` 为 DSH `ctx.web` 的搜索与抓取提供方，让原生 `web_search` / `web_fetch` 直接走本插件，并在 DSH 自带「网页搜索与获取」设置页可见。
- 抓取提供方第一层调用 DSH 自带的 `HttpFetchProvider`，实现原生抓取能力复用。
- 仅接管未设置或已知默认/旧上游值；用户显式选择其他提供方时不覆盖，面板支持一键接入与交还原生默认。
- `research` 正文抓取通过当前 `ctx.web.fetch` 完成，随用户选择使用原生或本插件抓取。

## Consequences

插件零密钥即可使用，不会产生搜索 API 费用；原生工具定义与设置页继续有效，且可与其他原生提供方共存切换。高级时间过滤、并发聚合等原生 seam 不支持的参数通过插件工具提供。
