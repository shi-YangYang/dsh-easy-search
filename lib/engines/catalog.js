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
    desc: "微软必应的网页搜索，中英文都稳定，适合大多数问题。",
    descEn: "Microsoft Bing web search; steady in Chinese and English and a good fit for most questions.",
  },
  {
    id: "ddg",
    label: "DuckDuckGo",
    labelZh: "DuckDuckGo",
    group: "general",
    time: true,
    desc: "DuckDuckGo 的网页搜索，重视隐私，适合英文问题。",
    descEn: "DuckDuckGo web search with a privacy-friendly approach; good for English questions.",
  },
  {
    id: "ddg-lite",
    label: "DuckDuckGo Lite",
    labelZh: "DuckDuckGo Lite",
    group: "general",
    time: true,
    desc: "DuckDuckGo 的简洁版，速度更快，偶尔会繁忙。",
    descEn: "A lighter DuckDuckGo search; faster replies, occasionally busy.",
  },
  {
    id: "anysearch",
    label: "AnySearch",
    labelZh: "AnySearch",
    group: "general",
    time: false,
    desc: "免费公共搜索，结果整齐，用来补充其他来源。",
    descEn: "Free public search with tidy results; a useful extra source.",
  },
  {
    id: "searxng",
    label: "SearXNG",
    labelZh: "SearXNG",
    group: "general",
    time: true,
    desc: "自己搭建的聚合搜索；需要先在“专家选项”填写实例地址。",
    descEn: "Your own metasearch instance; add its address under Expert options first.",
  },
  {
    id: "degoog",
    label: "Degoog",
    labelZh: "Degoog",
    group: "general",
    time: true,
    setup: "instance",
    desc: "自己搭建的 Degoog 聚合搜索；需要先在“专家选项”填写实例地址。",
    descEn: "Your own Degoog instance; add its address under Expert options first.",
  },
  {
    id: "exa",
    label: "Exa",
    labelZh: "Exa",
    group: "ai",
    time: true,
    desc: "擅长按意思找资料，日期筛选准确。",
    descEn: "Good at finding material by meaning, with reliable date filters.",
  },
  {
    id: "tavily",
    label: "Tavily",
    labelZh: "Tavily",
    group: "ai",
    time: true,
    desc: "摘要干净，适合查资料和研究型问题。",
    descEn: "Clean summaries; useful for research and background questions.",
  },
  {
    id: "keenable",
    label: "Keenable",
    labelZh: "Keenable",
    group: "ai",
    time: true,
    desc: "可以按发布时间筛选，适合找较新的内容。",
    descEn: "Filters by publish time; handy when looking for recent material.",
  },
  {
    id: "firecrawl",
    label: "Firecrawl",
    labelZh: "Firecrawl",
    group: "ai",
    time: true,
    desc: "支持按时间筛选；部分网络环境可能无法使用。",
    descEn: "Supports time filters; may be unavailable on some networks.",
  },
  {
    id: "parallel",
    label: "Parallel",
    labelZh: "Parallel",
    group: "ai",
    time: true,
    desc: "适合英文问题和研究资料，使用免费公共额度。",
    descEn: "Useful for English questions and research material on its free public tier.",
  },
  {
    id: "you",
    label: "You.com",
    labelZh: "You.com",
    group: "ai",
    time: false,
    desc: "You.com 的免费版本，每天有免费使用次数。",
    descEn: "The free You.com search, with a daily allowance.",
  },
  {
    id: "agy",
    label: "Antigravity CLI",
    labelZh: "Antigravity CLI",
    group: "local",
    time: false,
    setup: "cli",
    desc: "调用这台电脑上已经登录的 Antigravity CLI；没安装时会自动跳过。",
    descEn: "Uses the Antigravity CLI already signed in on this computer; skipped automatically when unavailable.",
  },
  {
    id: "baidu-html",
    label: "Baidu HTML",
    labelZh: "百度网页",
    group: "cn",
    time: false,
    desc: "百度网页搜索，中文内容覆盖广，频繁使用可能遇到验证。",
    descEn: "Baidu web search with broad Chinese coverage; frequent use may trigger a verification step.",
  },
  {
    id: "so360",
    label: "360 Search",
    labelZh: "360 搜索",
    group: "cn",
    time: true,
    desc: "360 网页搜索，作为中文结果的补充。",
    descEn: "360 web search; a useful extra for Chinese results.",
  },
  {
    id: "sogou",
    label: "Sogou",
    labelZh: "搜狗搜索",
    group: "cn",
    time: true,
    desc: "搜狗网页搜索，会自动还原跳转后的链接。",
    descEn: "Sogou web search that resolves redirect links automatically.",
  },
  {
    id: "wechat",
    label: "WeChat Articles",
    labelZh: "微信文章",
    group: "cn",
    time: false,
    desc: "查找微信公众号文章。",
    descEn: "Finds WeChat official account articles.",
  },
  {
    id: "toutiao",
    label: "Toutiao",
    labelZh: "今日头条",
    group: "cn",
    time: false,
    desc: "查找今日头条上的资讯和文章，建议再核对来源。",
    descEn: "Finds news and articles on Toutiao; check the source before relying on it.",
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
