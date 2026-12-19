// Research page-body cache backed by node:sqlite (zero extra dependencies).
// Node without node:sqlite degrades to a no-op; the plugin keeps working.
// The retention window comes from settings (cacheTtl minutes), not a fixed
// constant. LIKE search is sufficient for personal-scale row counts.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

let db = null;
try {
  const req = createRequire(import.meta.url);
  const { DatabaseSync } = req("node:sqlite");
  // Cache location: EASY_SEARCH_CACHE_DIR overrides the default
  // ~/.cache/dsh-easy-search directory.
  const dir = process.env.EASY_SEARCH_CACHE_DIR || join(homedir(), ".cache", "dsh-easy-search");
  mkdirSync(dir, { recursive: true });
  db = new DatabaseSync(join(dir, "research.db"));
  db.exec("CREATE TABLE IF NOT EXISTS pages(url TEXT PRIMARY KEY, title TEXT NOT NULL DEFAULT '', content TEXT NOT NULL, fetched_at INTEGER NOT NULL)");
} catch { /* node:sqlite unavailable: cache is disabled */ }

function finiteNow(now) {
  return typeof now === "function" ? Number(now()) : Number(now);
}

/** Cache switch and retention (minutes) shared by research and the bridge. */
export function resolveCacheWindow(config = {}) {
  const raw = Number(config?.cacheTtl);
  const minutes = Number.isFinite(raw) ? Math.min(Math.max(Math.round(raw), 0), 60) : 5;
  return { enabled: config?.cache !== false && minutes > 0, ttlMs: minutes * 60_000, minutes };
}

/** Number of fresh cached page bodies under the current cache settings. */
export function countFreshForConfig(config = {}, now = Date.now()) {
  const window = resolveCacheWindow(config);
  if (!window.enabled) return 0;
  return countFresh(window.ttlMs, now);
}

/** Fresh cached row for url within maxAgeMs, or null when absent/expired/disabled. */
export function getFresh(url, maxAgeMs, now = Date.now()) {
  if (!db) return null;
  const age = Number(maxAgeMs);
  if (!Number.isFinite(age) || age <= 0) return null;
  const stamp = finiteNow(now);
  const r = db.prepare("SELECT title, content, fetched_at FROM pages WHERE url = ? AND fetched_at > ?").get(url, stamp - age);
  return r ?? null;
}

/** Store or replace a page body; no-op when cache is unavailable. */
export function put(url, title, content, now = Date.now()) {
  if (!db) return false;
  const stamp = finiteNow(now);
  db.prepare("DELETE FROM pages WHERE url = ?").run(url);
  db.prepare("INSERT INTO pages(url, title, content, fetched_at) VALUES (?, ?, ?, ?)").run(url, title || "", content, stamp);
  return true;
}

/** Remove entries older than maxAgeMs, using the supplied clock. */
export function prune(maxAgeMs, now = Date.now()) {
  if (!db) return 0;
  const age = Number(maxAgeMs);
  if (!Number.isFinite(age) || age < 0) return 0;
  const stamp = finiteNow(now);
  return db.prepare("DELETE FROM pages WHERE fetched_at <= ?").run(stamp - age).changes ?? 0;
}

/** Number of cached page bodies still inside the retention window. */
export function countFresh(maxAgeMs, now = Date.now()) {
  if (!db) return 0;
  const age = Number(maxAgeMs);
  if (!Number.isFinite(age) || age <= 0) return 0;
  const stamp = finiteNow(now);
  return db.prepare("SELECT COUNT(*) AS n FROM pages WHERE fetched_at > ?").get(stamp - age).n ?? 0;
}

/** Full-text LIKE search over fresh cached pages, returning excerpts. */
export function search(query, limit = 8, { maxAgeMs = 7 * 24 * 3600 * 1000, now = Date.now() } = {}) {
  if (!db) return [];
  const age = Number(maxAgeMs);
  if (!Number.isFinite(age) || age <= 0) return [];
  const stamp = finiteNow(now);
  prune(age, stamp);
  const text = String(query ?? "");
  if (text === "") return [];
  const like = `%${text.replace(/[%_]/g, " ")}%`;
  const rows = db
    .prepare("SELECT url, title, content, fetched_at FROM pages WHERE (title LIKE ? OR content LIKE ?) AND fetched_at > ? ORDER BY fetched_at DESC LIMIT ?")
    .all(like, like, stamp - age, Math.min(Math.max(Number(limit) || 8, 1), 100));
  return rows.map((r) => {
    const i = r.content.toLowerCase().indexOf(text.toLowerCase());
    const start = Math.max(0, i - 40);
    return {
      url: r.url,
      title: r.title,
      excerpt: (start > 0 ? "…" : "") + r.content.slice(start, start + 160).replace(/\s+/g, " "),
      fetched_at: new Date(r.fetched_at).toISOString(),
    };
  });
}

/** Delete every cached page body. Returns true when storage is available. */
export function clearAll() {
  if (!db) return false;
  db.prepare("DELETE FROM pages").run();
  return true;
}
