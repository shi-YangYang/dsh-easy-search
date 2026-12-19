#!/usr/bin/env node
/** Release hygiene checks for dsh-easy-search. Run after the client build. */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const fail = (message) => problems.push(message);
const read = (path) => readFileSync(resolve(root, path), "utf8");

const manifest = JSON.parse(read("package.json"));
if (manifest.name !== "dsh-easy-search") fail("package name must be dsh-easy-search");
if (!manifest.author?.includes("小洋") || !manifest.author?.includes("shi-YangYang")) fail("author must be 小洋 (shi-YangYang)");
if (manifest.license !== "MIT") fail("license must be MIT");
if (!manifest.dsh?.bundle?.patch) fail("dsh.bundle.patch missing");
if (manifest.dsh?.client?.platform !== "web") fail("dsh.client.platform must be web");
for (const pkg of ["@deepseek-ai/dsh-client-locale", "@deepseek-ai/dsh-client-ui-commands"]) {
  if (!manifest.dsh?.client?.inject?.includes(pkg)) fail(`dsh.client.inject missing ${pkg}`);
}
for (const entry of [".", "./client", "./icon", "./locale/*.json"]) {
  if (!manifest.exports?.[entry]) fail(`package exports missing ${entry}`);
}

const required = [
  "lib/index.js", "cordis.patch.yml", "client/client.js", "icon.svg",
  "locale/zh.json", "locale/en.json", "docs/DETAIL.md", "docs/DETAIL.en.md",
  "assets/banner.svg", "assets/preview.svg",
  "assets/screenshot.png", "README.md", "README.zh-CN.md", "LICENSE",
  "THIRD_PARTY_NOTICES.md", "src/client/beui/LICENSE",
];
for (const path of required) {
  if (!existsSync(resolve(root, path)) || statSync(resolve(root, path)).size === 0) fail(`missing or empty required file: ${path}`);
}
for (const entry of ["lib/", "client/", "cordis.patch.yml", "locale/*.json", "docs", "assets/banner.svg", "assets/preview.svg", "assets/screenshot*.png", "icon.svg", "README.md", "README.zh-CN.md", "LICENSE", "THIRD_PARTY_NOTICES.md"]) {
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
    }
  }
}

// Built client wrapper.
const client = read("client/client.js");
if (!client.startsWith(`window.__ModuleLoader__.load({\n  id: "dsh-easy-search"`)) fail("client bundle wrapper is missing or has the wrong id");
if (client.includes("__ES_BEUI_CSS__")) fail("client bundle still contains the CSS placeholder");
if (!client.includes("window.__ModuleLoader__.load") || !client.includes('require("react")')) fail("client bundle does not consume host React");

// Brand and paid-engine exclusion across shipped source, fixtures and docs.
const bannedBrand = /DDDMUC|dsh-free-search|web-search-free|dsh_free_search|free-search-engine|modsearch/i;
const bannedEngines = /\b(zhipu|perplexity|serpbase|serply|serper|metaso|yandex|yuanbao|doubao|zhihu_global|zhihu_site|openai|gemini|claude|deepseek-tools|deepseek-official|google_search)\b/i;
const bannedCredentialCode = /\b(apiKey|api_key|resolveApiKey|openAlexApiKey|s2ApiKey|resolveCredential)\b|ctx\.credentials/;
const generated = new Set(["src/client/beui.generated.css"]);
const binaryExt = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2"]);
const skipDir = new Set(["node_modules", ".git", ".ptc", "tmp"]);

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
  if (bannedBrand.test(text)) fail(`${rel}: upstream project identifier found`);
  if (bannedEngines.test(text)) fail(`${rel}: paid engine identifier found`);
  if ((rel.startsWith("lib/") || rel.startsWith("src/")) && bannedCredentialCode.test(text)) {
    fail(`${rel}: credential/API-key code found in shipped source`);
  }
}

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
for (const path of ["README.md", "README.zh-CN.md"]) {
  const text = read(path);
  if (!/^# .+\n\n!\[[^\]]+\]\([^)]+\)/.test(text)) fail(`${path}: title is not followed immediately by a banner`);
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
