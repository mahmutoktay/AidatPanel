import crypto from "node:crypto";

const COOKIE = "admin_csrf";
const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

/** Üretimde çerezler yalnızca HTTPS üzerinden gider (ADMIN_COOKIE_SECURE=false ile kapatılır). */
export function secureCookies() {
  return process.env.NODE_ENV === "production" && process.env.ADMIN_COOKIE_SECURE !== "false";
}

export function sessionCookieOptions() {
  return { httpOnly: true, sameSite: "strict", path: "/", secure: secureCookies() };
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a ?? ""));
  const y = Buffer.from(String(b ?? ""));
  return x.length === y.length && x.length > 0 && crypto.timingSafeEqual(x, y);
}

/**
 * Double-submit CSRF koruması [SEC-11]: rastgele token çerezde tutulur, formlarda gizli
 * `_csrf` alanı (veya fetch için `X-CSRF-Token` başlığı) ile geri gönderilir.
 * Güvenli olmayan metotlarda ikisi eşleşmezse 403.
 */
export function csrfProtection(req, res, next) {
  let token = req.cookies?.[COOKIE];
  if (!token || !/^[a-f0-9]{64}$/.test(token)) {
    token = crypto.randomBytes(32).toString("hex");
    res.cookie(COOKIE, token, sessionCookieOptions());
  }
  res.locals.csrfToken = token;

  if (SAFE_METHODS.has(req.method)) return next();

  const submitted = req.body?._csrf ?? req.get("x-csrf-token");
  if (!safeEqual(submitted, token)) {
    return res.status(403).type("text/plain").send("Geçersiz veya eksik CSRF belirteci. Sayfayı yenileyip tekrar deneyin.");
  }
  next();
}
