import { sessionCookieOptions } from "./csrf.js";

const COOKIE = "admin_flash";

/**
 * Tek seferlik geri bildirim (POST → yönlendirme → GET). URL parametresi yerine kısa ömürlü çerez:
 * yenilemede tekrar görünmez ve bağlantıyla taklit edilemez.
 */
export function flashMiddleware(req, res, next) {
  const raw = req.cookies?.[COOKIE];
  res.locals.flash = null;
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.text === "string") res.locals.flash = parsed;
    } catch {
      /* bozuk çerez yok sayılır */
    }
    res.clearCookie(COOKIE, { path: "/" });
  }
  res.flash = (type, text, extra = {}) => {
    res.cookie(COOKIE, JSON.stringify({ type, text: String(text).slice(0, 600), ...extra }), {
      ...sessionCookieOptions(),
      maxAge: 60 * 1000,
    });
  };
  next();
}
