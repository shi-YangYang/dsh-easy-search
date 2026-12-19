// Headless browser fallback for web_fetch: renders JS-heavy pages and simple
// anti-bot challenges with an already-installed Chrome or Edge.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PDF_PATH = /\.pdf$/i;
/** 浏览器 dump 出来的 DOM 是不是 PDF 阅读器外壳（浏览器内置 viewer 的特征串）。 */
const PDF_VIEWER_SHELL = /mhjfbmdgcfjbbpaeojofohoefgiehjai|chrome-extension:\/\/[^"']+\/index\.html|pdfjs|PDFViewer|application\/pdf/i;

export function isPdfTarget(url) {
  try {
    return PDF_PATH.test(new URL(String(url)).pathname);
  } catch {
    return PDF_PATH.test(String(url ?? "").split(/[?#]/)[0]);
  }
}

export function isPdfContentType(contentType) {
  return /pdf/i.test(String(contentType ?? ""));
}

export function looksLikePdfViewerShell(html) {
  return PDF_VIEWER_SHELL.test(String(html ?? "").slice(0, 4000));
}

/**
 * 去掉宿主 turndown 一定会删除、却仍占字符预算的不可见内容（style / script /
 * noscript / 注释，以及超长的 base64 data: 资源）。
 *
 * 宿主的 web_fetch 会先把 HTML 截到 fetchMaxOutputChars（默认 2e5）再转 Markdown，
 * 而不少站点（The Guardian、BBC 等）把上百 KB 的内联 CSS 放在 <head> 里，正文
 * 因此在转换前就被截没，只剩 <title>。先剥掉这些必然被丢弃的内容，等于把字符
 * 预算让给正文，对宿主零侵入。
 *
 * 取舍：`<noscript>` 里放正文的站点会抓空——这类站点极少，且启用 JS 的浏览器
 * 本来也看不到 noscript 内容；data: 只删长度 ≥ 512 的，避免误伤短的内联图标。
 */
export function slimHtml(html) {
  return String(html)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, "")
    // template 的内容同样不渲染，但会占字符预算（宿主 turndown 也丢弃它）。
    .replace(/<template\b[^>]*>[\s\S]*?<\/template>/gi, "")
    .replace(/(src|href)\s*=\s*(["'])data:[^"']{512,}\2/gi, '$1=""');
}

/**
 * 微信公众号文章把正文容器 `#js_content` 先写成
 * `style="visibility: hidden; opacity: 0"`，等页面脚本加载后再显示。
 * T1 直连拿到的是脚本执行前的 HTML；宿主把 HTML 转 Markdown 时会按内联样式
 * 丢掉不可见元素，于是正文整块消失，只剩标题和作者。
 *
 * 只对 mp.weixin.qq.com 的 `#js_content` 开标签做定向清理，去掉隐藏声明；
 * 其他站点和其他元素的隐藏样式保持原样（可能是防爬用的隐藏文本）。
 */
export function isWeChatArticleUrl(url) {
  try {
    const host = new URL(String(url)).hostname.toLowerCase();
    return host === "mp.weixin.qq.com" || host.endsWith(".mp.weixin.qq.com");
  } catch {
    return false;
  }
}

export function revealWeChatContent(html, url) {
  const source = String(html ?? "");
  if (source === "" || !isWeChatArticleUrl(url)) return source;
  return source.replace(
    /<([a-zA-Z][-\w:]*)\b[^>]*\bid\s*=\s*(["'])js_content\2[^>]*>/i,
    (tag) => tag
      .replace(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i, (match, doubleQuoted, singleQuoted) => {
        const quote = doubleQuoted !== undefined ? '"' : "'";
        const css = doubleQuoted !== undefined ? doubleQuoted : singleQuoted;
        const cleaned = css
          .split(";")
          .map((decl) => decl.trim())
          .filter((decl) => {
            if (decl === "") return false;
            const colon = decl.indexOf(":");
            if (colon < 0) return true;
            const name = decl.slice(0, colon).trim().toLowerCase();
            const value = decl
              .slice(colon + 1)
              .trim()
              .toLowerCase()
              .replace(/\s*!important\s*$/, "");
            if (name === "visibility" && /^(hidden|collapse)\b/.test(value)) return false;
            if (name === "opacity" && /^(?:0+(?:\.0+)?|\.0+)$/.test(value)) return false;
            if (name === "display" && value === "none") return false;
            return true;
          })
          .join("; ");
        return cleaned === "" ? "" : ` style=${quote}${cleaned}${quote}`;
      })
      .replace(/\shidden(?=[\s/>=])/i, "")
  );
}

// ---------- T1.5：系统浏览器无头渲染（执行 JS 过挑战；无浏览器/失败/超时则静默跳过） ----------
const BROWSER_CANDIDATES = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/opt/google/chrome/chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/snap/bin/chromium",
  "/usr/bin/microsoft-edge",
  "/usr/bin/microsoft-edge-stable",
];
// 自定义浏览器路径。空 = 自动探测候选表；填了就只认这一个，
// 找不到时**不回落**候选表 —— 用户以为自己指定了 A 却悄悄跑成 B，
// 比直接跳过这一层更难排查。
let cachedBrowserKey;
let cachedBrowserPath; // undefined = 未检测；null = 无浏览器
export function findSystemBrowser(customPath = "") {
  const custom = String(customPath ?? "").trim();
  const cacheKey = custom;
  if (cachedBrowserKey === cacheKey && cachedBrowserPath !== undefined) return cachedBrowserPath;
  cachedBrowserKey = cacheKey;
  cachedBrowserPath = null;
  if (custom) {
    try {
      if (existsSync(custom)) cachedBrowserPath = custom;
    } catch {
      // 路径不可读：当作没有
    }
    return cachedBrowserPath;
  }
  for (const p of BROWSER_CANDIDATES) {
    try {
      if (existsSync(p)) {
        cachedBrowserPath = p;
        break;
      }
    } catch {
      // 忽略检测错误
    }
  }
  return cachedBrowserPath;
}

/** 测试用：清掉探测缓存。 */
export function resetBrowserCache() {
  cachedBrowserKey = undefined;
  cachedBrowserPath = undefined;
}

/** 测试用/诊断用：当前会选中的浏览器路径（未命中为 null）。 */
export function detectBrowser(customPath = "") {
  return findSystemBrowser(customPath);
}

/**
 * 无头浏览器的代理参数。
 *
 * Chromium 在没有任何代理参数时会去读平台代理：Linux KDE 的 kioslaverc、GNOME 的
 * GSettings、Windows 的 WinINET、macOS 的网络设置。以前这里只在插件解析出代理时
 * 才传参数，于是「插件没配代理」和「浏览器走了桌面代理」会同时成立，而报错只写
 * `proxy: none` —— 分不清是站点挂了还是代理没配好。
 *
 *   system  不传参数，交给 Chromium 读系统 / 桌面代理（默认，保持原行为）
 *   direct  强制直连
 *   follow  跟随抓取层：有显式代理就用，没有就直连
 *
 * --no-proxy-server 的优先级高于 --proxy-server，两参数同时给会强制直连，
 * 所以三条分支互斥。
 */
export const BROWSER_PROXY_MODES = ["system", "direct", "follow"];

export function browserProxyArgs(mode, proxy = "") {
  const picked = BROWSER_PROXY_MODES.includes(String(mode ?? "")) ? String(mode) : "system";
  const value = String(proxy ?? "").trim();
  if (picked === "direct") return ["--no-proxy-server"];
  if (picked === "follow") return value !== "" ? [`--proxy-server=${value}`] : ["--no-proxy-server"];
  return [];
}

export function browserDumpDom(browserPath, url, {
  timeoutMs = 25000, signal, proxy = "", proxyMode = "system", guardProxy = "", maxDomChars = 5 * 1024 * 1024,
} = {}) {
  return new Promise((resolve) => {
    // 独立 user-data-dir：避免与用户正在运行的浏览器实例抢同一 profile（共享 profile 时无输出/立即退出）
    let tmpDir;
    let child;
    try {
      tmpDir = mkdtempSync(join(tmpdir(), "dsh-easy-search-browser-"));
      child = spawn(browserPath, [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-sandbox",
        // 抑制崩溃上报/组件更新/账号同步：Windows 实测这些会在 tmp profile 下反复报错
        // （Crashpad settings.dat 写入失败、get_updates failed）并偶发导致退出码异常/无输出
        "--disable-breakpad",
        "--disable-crashpad",
        "--disable-component-update",
        "--disable-sync",
        `--user-data-dir=${tmpDir}`,
        // Fetch fallback always supplies the loopback guard proxy. It validates
        // every hop, and disabling Chromium's implicit loopback bypass prevents
        // redirects to localhost from skipping the proxy.
        ...(guardProxy
          ? [`--proxy-server=${guardProxy}`, "--proxy-bypass-list=<-loopback>"]
          : browserProxyArgs(proxyMode, proxy)),
        "--dump-dom",
        "--virtual-time-budget=10000",
        url,
        // POSIX 下让浏览器自立进程组：killTree 才能整组杀（渲染子进程随组一起走），
        // 也不会被宿主的 Ctrl+C 误伤（浏览器生命周期由本函数自己管）。
      ], { stdio: ["ignore", "pipe", "pipe"], windowsHide: true, detached: process.platform !== "win32" });
    } catch {
      if (tmpDir) try { rmSync(tmpDir, { recursive: true, force: true }); } catch { /* 忽略 */ }
      resolve(null);
      return;
    }
    let out = "";
    let truncated = false;
    const maxChars = Math.max(1, Number(maxDomChars) || 5 * 1024 * 1024);
    let done = false;
    // 杀整棵进程树：Edge/Chrome 是多进程架构，child.kill 只杀主进程会残留渲染子进程
    // taskkill 只存在于 Windows；POSIX 走独立进程组整组 SIGKILL。
    //      另：spawn 的失败是异步 'error' 事件，同步 try/catch 抓不到——不挂监听器会升级成
    //      uncaughtException 把 dsh 宿主整个带走，所以 taskkill 必须挂 on("error") 并 unref。
    const killTree = () => {
      const fallback = () => { try { child.kill("SIGKILL"); } catch { /* 忽略 */ } };
      if (process.platform !== "win32") {
        try { process.kill(-child.pid, "SIGKILL"); } // 组已退出时 ESRCH，交给 fallback
        catch { fallback(); }
        return;
      }
      try {
        const killer = spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true, stdio: "ignore" });
        killer.on("error", fallback);
        killer.unref();
      } catch {
        fallback();
      }
    };
    const finish = (ok) => {
      if (done) return;
      done = true;
      killTree();
      if (tmpDir) {
        // 浏览器进程退出后才能删 profile 目录；延迟清理，失败无所谓
        setTimeout(() => { try { rmSync(tmpDir, { recursive: true, force: true }); } catch { /* 忽略 */ } }, 500);
      }
      resolve(ok && out.length > 0 ? { html: out, truncated } : null);
    };
    child.stdout.on("data", (c) => {
      if (out.length >= maxChars) {
        truncated = true;
        return;
      }
      let text = c.toString("utf8");
      const room = maxChars - out.length;
      if (text.length > room) {
        text = text.slice(0, room);
        truncated = true;
      }
      out += text;
    });
    // stderr 必须 pipe 且读取丢弃：Windows 上 Edge 无头模式 stderr 指向 NUL 会卡死（实测 exit=1/0 输出）
    child.stderr.on("data", () => {});
    child.on("error", () => finish(false));
    // 以 exit 为准：Edge/Chrome 的渲染子进程会继承 stdout pipe，"close" 可能迟迟不触发；
    // 稍等 200ms 让残余数据 flush 到齐（exit 与 stdout 到达之间有窗口）。
    child.on("exit", (code) => {
      setTimeout(() => finish(code === 0 || out.length > 0), 200);
    });
    setTimeout(() => finish(false), timeoutMs);
    if (signal) {
      if (signal.aborted) finish(false);
      else signal.addEventListener("abort", () => finish(false), { once: true });
    }
  });
}

