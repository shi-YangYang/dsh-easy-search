/**
 * Failure classification for free engine calls. Classes drive cooldowns,
 * single-retry behaviour and readable fallback notes.
 */

export const FAILURE_CLASSES = Object.freeze([
  "quota", "auth", "bot-wall", "transient", "invalid-response", "unknown",
]);

export const FAILURE_CLASS_LABELS = Object.freeze({
  quota: "is out of quota",
  auth: "is misconfigured",
  "bot-wall": "is rate-limited (anti-bot)",
  transient: "failed (transient)",
  "invalid-response": "returned an invalid response",
  cooldown: "is cooling down",
  unknown: "unavailable or failed",
});

export function classifyFailure(error) {
  const message = error instanceof Error ? error.message : String(error);
  const lower = message.toLowerCase();
  const rateLimited = /\b429\b|rate limit|too many requests|overloaded|slow down/.test(lower);
  if (
    /quota|usage limit|too many requests|rate limit exceeded|free tier rate limit|daily limit|monthly limit|\b402\b|\b432\b/.test(lower)
  ) {
    return { class: "quota", message, rateLimited: true };
  }
  if (/api key|unauthorized|\b401\b|\b403\b|not configured/.test(lower) && /invalid|rejected|forbidden|unauthorized/.test(lower)) {
    return { class: "auth", message, rateLimited: false };
  }
  if (/anti-bot|captcha|unusual traffic|robot check|rate-limited right now|bot wall|bot-wall|验证码|安全验证/.test(lower)) {
    return { class: "bot-wall", message, rateLimited };
  }
  if (
    rateLimited ||
    /http 5\d\d|timeout|timed out|aborted|fetch failed|econn|network|socket|connection reset/.test(lower)
  ) {
    return { class: "transient", message, rateLimited };
  }
  if (/invalid json|unexpected|parse|empty response|returned 0 results|malformed|no data/.test(lower)) {
    return { class: "invalid-response", message, rateLimited: false };
  }
  return { class: "unknown", message, rateLimited: false };
}
