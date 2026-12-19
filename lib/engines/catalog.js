/**
 * Single source of truth for the free engine catalog: ids, labels, groups,
 * time-filter support and defaults. Everything in the UI and search service
 * derives from this module.
 */

export const ENGINES = Object.freeze([
  {
    id: "bing",
    label: "Bing",
    labelZh: "必应",
    group: "general",
    time: false,
    desc: "网页结果稳定，中文与英文都适用，自动路由的默认首选。",
  },
  {
    id: "ddg",
    label: "DuckDuckGo",
    labelZh: "DuckDuckGo",
    group: "general",
    time: true,
    desc: "DuckDuckGo HTML 版，英文与隐私友好查询。",
  },
  {
    id: "ddg-lite",
    label: "DuckDuckGo Lite",
    labelZh: "DuckDuckGo Lite",
    group: "general",
    time: true,
    desc: "轻量版 DuckDuckGo，响应更快，偶发限流。",
  },
  {
    id: "anysearch",
    label: "AnySearch",
    labelZh: "AnySearch",
    group: "general",
    time: false,
    desc: "匿名公共搜索额度，结构化结果，适合作为通用补充。",
  },
  {
    id: "searxng",
    label: "SearXNG",
    labelZh: "SearXNG",
    group: "general",
    time: true,
    desc: "多实例元搜索，可在偏好里填写自己的实例地址。",
  },
  {
    id: "degoog",
    label: "Degoog",
    labelZh: "Degoog",
    group: "general",
    time: true,
    setup: "instance",
    desc: "自建 Degoog 聚合器，需要先在偏好里填写实例地址。",
  },
  {
    id: "exa",
    label: "Exa",
    labelZh: "Exa",
    group: "ai",
    time: true,
    desc: "Exa 匿名 MCP 档，语义检索与日期过滤准确。",
  },
  {
    id: "tavily",
    label: "Tavily",
    labelZh: "Tavily",
    group: "ai",
    time: true,
    desc: "Tavily 匿名档，结果摘要干净，适合研究型问题。",
  },
  {
    id: "keenable",
    label: "Keenable",
    labelZh: "Keenable",
    group: "ai",
    time: true,
    desc: "Keenable 匿名 MCP 档，支持精确的发布时间过滤。",
  },
  {
    id: "firecrawl",
    label: "Firecrawl",
    labelZh: "Firecrawl",
    group: "ai",
    time: true,
    desc: "Firecrawl 匿名搜索档，带时间过滤；代理出口可能被限制。",
  },
  {
    id: "parallel",
    label: "Parallel",
    labelZh: "Parallel",
    group: "ai",
    time: true,
    desc: "Parallel 官方 MCP 匿名额度，适合英文及研究型查询。",
  },
  {
    id: "you",
    label: "You.com",
    labelZh: "You.com",
    group: "ai",
    time: false,
    desc: "You.com 官方免 Key 档，每日免费额度。",
  },
  {
    id: "agy",
    label: "Antigravity CLI",
    labelZh: "Antigravity CLI",
    group: "local",
    time: false,
    setup: "cli",
    desc: "调用本机已登录的 Antigravity CLI；未安装或未登录时自动跳过。",
  },
  {
    id: "baidu-html",
    label: "Baidu HTML",
    labelZh: "百度网页",
    group: "cn",
    time: false,
    desc: "百度网页结果，中文覆盖全面，高频请求可能触发验证码。",
  },
  {
    id: "so360",
    label: "360 Search",
    labelZh: "360 搜索",
    group: "cn",
    time: true,
    desc: "360 网页搜索，反爬较严，作为中文补充。",
  },
  {
    id: "sogou",
    label: "Sogou",
    labelZh: "搜狗搜索",
    group: "cn",
    time: true,
    desc: "搜狗网页搜索，自动还原跳转链接。",
  },
  {
    id: "wechat",
    label: "WeChat Articles",
    labelZh: "微信文章",
    group: "cn",
    time: false,
    desc: "通过搜狗微信搜索查找公众号文章，保留单次签名链接。",
  },
  {
    id: "toutiao",
    label: "Toutiao",
    labelZh: "今日头条",
    group: "cn",
    time: false,
    desc: "今日头条内容搜索，聚合内容较多，建议二次核对。",
  },
]);

export const ALL_ENGINE_IDS = Object.freeze(ENGINES.map((engine) => engine.id));
export const ENGINE_BY_ID = Object.freeze(Object.fromEntries(ENGINES.map((engine) => [engine.id, engine])));

/** Engines enabled in the automatic chain when the plugin is first installed. */
export const DEFAULT_ENABLED_ENGINES = Object.freeze([
  "bing",
  "anysearch",
  "exa",
  "tavily",
  "keenable",
  "firecrawl",
  "parallel",
  "you",
  "ddg",
  "ddg-lite",
  "searxng",
]);

export const DEFAULT_FALLBACK_ORDER = Object.freeze([
  "bing",
  "anysearch",
  "exa",
  "tavily",
  "keenable",
  "firecrawl",
  "parallel",
  "you",
  "ddg",
  "ddg-lite",
  "searxng",
  "degoog",
  "agy",
  "baidu-html",
  "so360",
  "sogou",
  "wechat",
  "toutiao",
]);

export const DEFAULT_ZH_POOL = Object.freeze(["bing", "anysearch", "exa", "tavily"]);
export const DEFAULT_EN_POOL = Object.freeze(["bing", "exa", "tavily"]);

export const TIME_ENGINES = Object.freeze([
  "exa", "tavily", "keenable", "firecrawl", "parallel", "searxng", "degoog", "ddg", "ddg-lite", "so360", "sogou",
]);

export const SETUP_REQUIRED_ENGINES = Object.freeze(
  ENGINES.filter((engine) => engine.setup !== undefined).map((engine) => engine.id)
);

export const SEARCH_MODES = Object.freeze(["auto", "multi", ...ALL_ENGINE_IDS]);

export function isKnownEngine(id) {
  return typeof id === "string" && Object.prototype.hasOwnProperty.call(ENGINE_BY_ID, id);
}

export function isTimeEngine(id) {
  return TIME_ENGINES.includes(id);
}
