#!/usr/bin/env node
/** Release hygiene checks for dsh-easy-search. Run after the client build. */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { TOOL_IDS } from "../lib/core/settings.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const fail = (message) => problems.push(message);
const read = (path) => readFileSync(resolve(root, path), "utf8");

const manifest = JSON.parse(read("package.json"));
if (manifest.name !== "@shi-yangyang/dsh-easy-search") fail("package name must be @shi-yangyang/dsh-easy-search");
if (!/name:\s*['"]@shi-yangyang\/dsh-easy-search['"]/.test(read("cordis.patch.yml"))) fail("cordis.patch.yml plugin row name must match the scoped package name");
if (!manifest.author?.includes("小洋") || !manifest.author?.includes("shi-YangYang")) fail("author must be 小洋 (shi-YangYang)");
if (manifest.license !== "MIT") fail("license must be MIT");
if (!manifest.dsh?.bundle?.patch) fail("dsh.bundle.patch missing");
if (manifest.dsh?.client?.platform !== "web") fail("dsh.client.platform must be web");
if (manifest.engines?.dsh !== "^0.4.0-rc.2" || manifest.dsh?.engines?.dsh !== manifest.engines.dsh) {
  fail("engines.dsh and dsh.engines.dsh must both declare the verified ^0.4.0-rc.2 range");
}
const versionSource = read("lib/version.js");
const runtimeVersion = versionSource.match(/export const PACKAGE_VERSION = "([^"]+)";/)?.[1];
if (!runtimeVersion || runtimeVersion !== manifest.version) {
  fail(`lib/version.js PACKAGE_VERSION (${runtimeVersion || "missing"}) must match package.json version (${manifest.version})`);
}
if (!/import \{ PACKAGE_VERSION \} from "\.\/version\.js";/.test(read("lib/index.js"))) fail("lib/index.js must derive PACKAGE_VERSION from lib/version.js");
if (!/import \{ PACKAGE_VERSION \} from "\.\.\/version\.js";/.test(read("lib/core/bridge.js")) || /version = "[^"]+"/.test(read("lib/core/bridge.js"))) {
  fail("lib/core/bridge.js default version must derive from PACKAGE_VERSION");
}
for (const pkg of ["@radix-ui/react-switch", "@radix-ui/react-radio-group", "@radix-ui/react-collapsible"]) {
  if (!manifest.devDependencies?.[pkg]) fail(`devDependencies missing UI primitive ${pkg}`);
}
for (const pkg of ["@deepseek-ai/dsh-client-locale", "@deepseek-ai/dsh-client-ui-commands"]) {
  if (!manifest.dsh?.client?.inject?.includes(pkg)) fail(`dsh.client.inject missing ${pkg}`);
}
for (const entry of [".", "./client", "./icon", "./locale/*.json"]) {
  if (!manifest.exports?.[entry]) fail(`package exports missing ${entry}`);
}

const required = [
  "lib/index.js", "cordis.patch.yml", "client/client.js", "icon.svg",
  "locale/zh.json", "locale/en.json", "docs/DETAIL.md", "docs/DETAIL.en.md",
  "assets/banner.svg", "assets/preview.svg", "assets/preview-en.svg",
  "assets/screenshot.png", "assets/screenshot-en.png", "screenshots.json",
  "README.md", "README.zh-CN.md", "LICENSE",
  "THIRD_PARTY_NOTICES.md", "src/client/beui/LICENSE",
];
for (const path of required) {
  if (!existsSync(resolve(root, path)) || statSync(resolve(root, path)).size === 0) fail(`missing or empty required file: ${path}`);
}
for (const entry of ["lib/", "client/", "cordis.patch.yml", "locale/*.json", "docs", "assets/banner.svg", "assets/preview*.svg", "assets/screenshot*.png", "screenshots.json", "icon.svg", "src/client/beui/LICENSE", "README.md", "README.zh-CN.md", "LICENSE", "THIRD_PARTY_NOTICES.md"]) {
  if (!manifest.files?.includes(entry)) fail(`package files missing ${entry}`);
}

// Icon contract: transparent 36x36, no text/style/script or remote references.
const icon = read("icon.svg");
if (!/viewBox="0 0 36 36"/.test(icon) || !/width="36"/.test(icon) || !/height="36"/.test(icon)) fail("icon.svg must be 36x36");
for (const forbidden of [/<text\b/i, /<style\b/i, /<script\b/i, /href\s*=\s*["']https?:/i, /@import/i]) {
  if (forbidden.test(icon)) fail(`icon.svg contains forbidden markup: ${forbidden}`);
}
if (/<rect[^>]*width="36"[^>]*height="36"[^>]*fill="#(?:fff|ffffff)"/i.test(icon)) fail("icon.svg must have a transparent background");

// Locale metadata and single-image detail documents.
for (const lang of ["zh", "en"]) {
  const locale = JSON.parse(read(`locale/${lang}.json`));
  const meta = locale.meta ?? {};
  if (!meta.title || !meta.description || !meta.detail) fail(`locale/${lang}.json meta is incomplete`);
  if (meta.title.length > 48) fail(`locale/${lang}.json title is too long`);
  if (meta.description.length > 180) fail(`locale/${lang}.json description is too long`);
  if (!existsSync(resolve(root, meta.detail))) {
    fail(`locale/${lang}.json meta.detail points to a missing file`);
  } else {
    const lines = read(meta.detail).split(/\r?\n/).filter((line) => line.trim() !== "");
    if (lines.length !== 1 || !/^!\[[^\]]+\]\([^)]+\)$/.test(lines[0])) {
      fail(`${meta.detail} must contain exactly one markdown image line`);
    } else {
      const target = /^\!\[[^\]]+\]\(([^)]+)\)$/.exec(lines[0])?.[1];
      const imagePath = resolve(root, dirname(meta.detail), target ?? "");
      if (!target || !existsSync(imagePath)) fail(`${meta.detail} image target does not exist`);
      else if (target && imagePath !== resolve(root, lang === "en" ? "assets/screenshot-en.png" : "assets/screenshot.png")) {
        fail(`${meta.detail} must use the ${lang === "en" ? "English" : "Chinese"} screenshot`);
      }
    }
  }
}

// Built client wrapper.
const client = read("client/client.js");
if (!client.startsWith(`window.__ModuleLoader__.load({\n  id: ${JSON.stringify(manifest.name)}`)) fail("client bundle wrapper is missing or has the wrong id");
if (client.includes("__ES_BEUI_CSS__")) fail("client bundle still contains the CSS placeholder");
if (!client.includes("window.__ModuleLoader__.load") || !client.includes('require("react")')) fail("client bundle does not consume host React");

// Brand and paid-engine exclusion across shipped source, fixtures and docs.
const bannedBrand = /DDDMUC|dsh-free-search|web-search-free|dsh_free_search|free-search-engine|modsearch/i;
const bannedEngines = /\b(zhipu|perplexity|serpbase|serply|serper|metaso|yandex|yuanbao|doubao|zhihu_global|zhihu_site|openai|gemini|claude|deepseek-tools|deepseek-official|google_search)\b/i;
const bannedLegacy = /easy-search-mcp|P3-[1-8]|assert-weather-contract|mcp_server\.js|registries\.py|sec_edgar\.py|0\.8\.[45]|移植方案|ponytail|参考实现|stdio MCP|MCP server|\bT1(?:\.5)?\b|首版|rapidfuzz|reference implementation|ported from|earlier version/i;
const bannedCredentialCode = /\b(api[_-]?key|authorization|bearer|resolveApiKey|openAlexApiKey|s2ApiKey|resolveCredential|credentialStore)\b|ctx\.credentials/i;
const generated = new Set(["src/client/beui.generated.css"]);
const binaryExt = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2"]);
const skipDir = new Set(["node_modules", ".git", ".ptc", "tmp"]);

/** Strip comments and string/template literals so only executable identifiers remain. */
function codeOnly(source) {
  let out = "";
  let mode = "code";
  let quote = "";
  for (let i = 0; i < source.length; i += 1) {
    const c = source[i];
    const n = source[i + 1];
    if (mode === "code") {
      if (c === "/" && n === "/") { mode = "line"; i += 1; continue; }
      if (c === "/" && n === "*") { mode = "block"; i += 1; continue; }
      if (c === "'" || c === '"' || c === "`") { quote = c; mode = "string"; out += " "; continue; }
      out += c;
    } else if (mode === "line") {
      if (c === "\n") { mode = "code"; out += "\n"; }
    } else if (mode === "block") {
      if (c === "*" && n === "/") { mode = "code"; i += 1; }
    } else if (mode === "string") {
      if (c === "\\") i += 1;
      else if (c === quote) mode = "code";
    }
  }
  return out;
}

function walk(dir, out = []) {
  for (const name of readdirSync(resolve(root, dir))) {
    if (skipDir.has(name) || name.startsWith(".")) continue;
    const rel = join(dir, name);
    const stat = statSync(resolve(root, rel));
    if (stat.isDirectory()) walk(rel, out);
    else out.push(rel);
  }
  return out;
}

const files = [];
for (const rel of [...walk("lib")].filter((path) => path.endsWith(".js") && path !== "lib/version.js")) {
  const text = read(rel);
  if (/dsh-easy-search\/\d/.test(text)) fail(`${rel}: hard-coded first-party User-Agent version; derive it from PACKAGE_VERSION`);
  if (/dsh-easy-search\/\$\{PACKAGE_VERSION\}/.test(text) && !/import \{ PACKAGE_VERSION \} from ["'][^"']*version\.js["']/.test(text)) {
    fail(`${rel}: first-party User-Agent must import PACKAGE_VERSION from version.js`);
  }
}
for (const part of ["lib", "src", "tests", "scripts", "locale", "docs", "assets", "client"]) {
  if (existsSync(resolve(root, part))) {
    for (const child of readdirSync(resolve(root, part))) {
      const rel = join(part, child);
      if (statSync(resolve(root, rel)).isDirectory()) walk(rel, files);
      else files.push(rel);
    }
  }
}
files.push("package.json", "cordis.patch.yml", "README.md", "README.zh-CN.md", "THIRD_PARTY_NOTICES.md", "LICENSE");

for (const rel of [...new Set(files)]) {
  if (rel === "scripts/check.mjs") continue;
  if (generated.has(rel) || binaryExt.has(extname(rel))) continue;
  if (rel === "pnpm-lock.yaml") continue;
  const text = readFileSync(resolve(root, rel), "utf8");
  if (/(?:inject|get|set|provide|isolate|intercept)\s*(?:\?\.)?\(\s*\[?\s*["'](?:remote\.|connection\.authentication|uiSession\.)[^"']*["']/.test(text)) {
    fail(`${rel}: legacy dotted Cordis associated service key; use the DSH 0.4 colon form`);
  }
  if (bannedBrand.test(text)) fail(`${rel}: upstream project identifier found`);
  if (bannedEngines.test(text)) fail(`${rel}: paid engine identifier found`);
  if (bannedLegacy.test(text)) fail(`${rel}: legacy project fingerprint found`);
  if ((rel.startsWith("lib/") || rel.startsWith("src/")) && bannedCredentialCode.test(codeOnly(text))) {
    fail(`${rel}: credential/API-key code found in shipped source`);
  }
}

// Handwritten panel CSS must use DSH theme tokens, never fixed light/dark colors.
for (const path of ["src/client/styles.ts", "src/client/beui.css"]) {
  const text = read(path);
  if (/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/.test(text)) fail(`${path}: fixed color literal found; use DSH theme tokens`);
}
const panelStyles = read("src/client/styles.ts");
const fontSizes = [...panelStyles.matchAll(/font-size:\s*([\d.]+)px/g)].map((match) => Number(match[1]));
if (fontSizes.some((size) => size < 13)) fail("src/client/styles.ts: panel typography must not go below 13px");
if (/\.es-(?:textarea|toggle)\b|\.es-input\s*[{,:]|resize\s*:/.test(panelStyles)) {
  fail("src/client/styles.ts: hand-rolled input/textarea/toggle or resizable controls are not allowed");
}
const uiLayer = read("src/client/components.tsx");
for (const dependency of [
  'from "./beui/components/motion/button/base.js"',
  'from "./beui/components/motion/tabs.js"',
  'from "./beui/components/motion/select.js"',
  'from "./beui/components/motion/input.js"',
  'from "@radix-ui/react-switch"',
  'from "@radix-ui/react-radio-group"',
  'from "@radix-ui/react-collapsible"',
]) {
  if (!uiLayer.includes(dependency)) fail(`src/client/components.tsx: missing component-library binding ${dependency}`);
}
const inputBlocks = uiLayer.match(/<Input\b[\s\S]*?\/>/g) ?? [];
if (inputBlocks.length === 0) fail("src/client/components.tsx: BeUI Input wrapper missing");
for (const block of inputBlocks) {
  if (/\b(?:style|className|height)\s*=|classNames=\{\{[^}]*\bfield\s*:/.test(block)) {
    fail("src/client/components.tsx: input size/style overrides are not allowed");
  }
}
for (const rel of walk("src/client").filter((path) => /\.(?:ts|tsx)$/.test(path) && !path.startsWith("src/client/beui/") && path !== "src/client/components.tsx")) {
  const text = readFileSync(resolve(root, rel), "utf8");
  if (/from\s+["'][^"']*\/beui\//.test(text)) {
    fail(`${rel}: import BeUI components through the project UI layer (src/client/components.tsx)`);
  }
}
// Project pages must compose the UI layer instead of hand-writing native controls.
const projectClientFiles = [...walk("src/client").filter((rel) => rel.endsWith(".tsx") && !rel.startsWith("src/client/beui/") && !rel.includes("beui.generated"))];
for (const rel of projectClientFiles) {
  const text = readFileSync(resolve(root, rel), "utf8");
  if (/<(?:button|input|textarea|select)\b/.test(text)) {
    fail(`${rel}: raw native control found; use the BeUI/Radix wrapper layer`);
  }
  if (/size="sm"/.test(text)) fail(`${rel}: small library control size is not allowed in the panel`);
  if (/es-(?:hint|summary-desc|section-lead|tab-lead|section-summary|tool-desc|setting-desc|setting-state|source-desc|source-hint|choice-desc|tagline|group-label|hero-desc|home-(?:note|foot)|reset-(?:copy|title|desc)|strategy(?:-[a-z]+)*|card(?:-[a-z]+)*|subsection(?:-[a-z]+)*)\b/.test(text)) {
    fail(`${rel}: explanatory helper text or redundant section summary markup is not allowed in the panel`);
  }
  if (/\b(?:hint|summary)\s*=\s*(?:\{|["'])/.test(text)) fail(`${rel}: explanatory hint/summary props are not allowed in the panel`);
}
const panelCss = ["src/client/styles.ts", "src/client/beui.css"].map(read).join("\n");
const definedTokens = new Set([...panelCss.matchAll(/(--es-[a-z0-9-]+)\s*:/g)].map((match) => match[1]));
for (const match of panelCss.matchAll(/var\((--es-[a-z0-9-]+)/g)) {
  if (!definedTokens.has(match[1])) fail(`panel CSS uses undefined token ${match[1]}`);
}

// Brand illustrations must match the label-only home instead of promoting extra copy.
const bannerSvg = read("assets/banner.svg");
const previewZh = read("assets/preview.svg");
const previewEn = read("assets/preview-en.svg");
if (!bannerSvg.includes(`${TOOL_IDS.length} 个内置工具`)) fail("assets/banner.svg: built-in tool count is stale");
if (!previewZh.includes("已经准备好了") || !previewZh.includes("测试一下搜索")) fail("assets/preview.svg: minimal home labels are missing or stale");
if (!previewEn.includes("all set") || !previewEn.includes("Try a search")) fail("assets/preview-en.svg: minimal home labels are missing or stale");
if (previewZh.includes("11 个免费工具") || previewEn.includes("11 built-in tools")) fail("assets/preview*.svg: old promotional tool/source footer must not return");

// Config surface: no static web takeover, no credential fields.
for (const path of ["lib/index.js", "lib/core/settings.js", "lib/core/web_integration.js", "lib/core/fetch.js"]) {
  const text = read(path);
  if (/credentials/.test(text.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, ""))) {
    fail(`${path}: credential service access found`);
  }
}

// Syntax check every host JavaScript module.
for (const file of walk("lib").filter((path) => path.endsWith(".js"))) {
  const result = spawnSync(process.execPath, ["--check", resolve(root, file)], { encoding: "utf8" });
  if (result.status !== 0) fail(`${file}: syntax error: ${result.stderr.split("\n")[0]}`);
}

// README structural contract (Standard Readme, banner + badges + license last).
const readmeIntros = { "README.zh-CN.md": manifest.description, "README.md": "Easy-Search: keyless multi-engine search, fetch and research tools for DSH with native web_search / web_fetch." };
for (const path of ["README.md", "README.zh-CN.md"]) {
  const text = read(path);
  if (!/^# dsh-easy-search\b[^\n]*\n\n!\[[^\]]+\]\([^)]+\)/.test(text)) fail(`${path}: title must name dsh-easy-search and be followed immediately by a banner`);
  const lines = text.split(/\r?\n/);
  const intro = lines.slice(1).find((line) => line.trim() && !line.startsWith("![") && !line.startsWith("[![") && !line.startsWith("English |") && !line.startsWith("简体中文") && !line.startsWith("<!--"));
  if (!intro || intro.length >= 120) fail(`${path}: missing one-line intro under 120 characters`);
  else if (intro.trim() !== readmeIntros[path]) fail(`${path}: intro must match the package/project description (${readmeIntros[path]})`);
  const wantedAssets = path === "README.md"
    ? ["./assets/screenshot-en.png", "./assets/preview-en.svg"]
    : ["./assets/screenshot.png", "./assets/preview.svg"];
  if (!text.includes("DSH-0.4.x")) fail(`${path}: DSH compatibility badge must match the verified 0.4.x range`);
  if (/0\.3\.x/.test(text)) fail(`${path}: DSH requirements must not advertise 0.3.x compatibility`);
  for (const asset of wantedAssets) {
    if (!text.includes(`](${asset})`)) fail(`${path}: localized image ${asset} is not referenced`);
  }
  if (/npmjs\.com\/package\/dsh-easy-search/.test(text)) fail(`${path}: npm badge must only be used after the registry package is live`);
  if (!/https:\/\/img\.shields\.io\//.test(text)) fail(`${path}: no shields badge found`);
  const badgeLines = text.split(/\r?\n/).filter((line) => line.includes("img.shields.io/"));
  if (badgeLines.some((line) => !/^\[!\[.*\]\(.*\)\]\(.*\)$/.test(line.trim()))) fail(`${path}: each badge must occupy its own line`);
  const licenseHeading = path === "README.zh-CN.md" ? "\n## 许可证\n" : "\n## License\n";
  const licenseIndex = text.lastIndexOf(licenseHeading);
  const laterHeading = licenseIndex < 0 ? null : text.slice(licenseIndex + 1).match(/\n## (?!License|许可证)/);
  if (licenseIndex < 0 || laterHeading) fail(`${path}: License section must be last`);
  if (!/MIT/.test(text) || !/小洋/.test(text)) fail(`${path}: license owner missing`);
}

if (problems.length > 0) {
  console.error(`dsh-easy-search check failed (${problems.length}):`);
  for (const message of problems) console.error(`  - ${message}`);
  process.exit(1);
}
console.log("dsh-easy-search check passed: manifest, locale, assets, bundle, free-only source and README contract verified.");
