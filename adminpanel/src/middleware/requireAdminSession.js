import { adminApi, cookieHeader } from "../services/apiClient.js";
import { sessionCookieOptions } from "./csrf.js";

const ACCESS_MAX_AGE = 15 * 60 * 1000;
const REFRESH_MAX_AGE = 8 * 60 * 60 * 1000;

export function setSessionCookies(res, { accessToken, refreshToken }) {
  if (accessToken) res.cookie("admin_token", accessToken, { ...sessionCookieOptions(), maxAge: ACCESS_MAX_AGE });
  if (refreshToken) res.cookie("admin_refresh", refreshToken, { ...sessionCookieOptions(), maxAge: REFRESH_MAX_AGE });
}

export function clearSessionCookies(res) {
  res.clearCookie("admin_token", { path: "/" });
  res.clearCookie("admin_refresh", { path: "/" });
}

/** Erişim belirteci düşmüşse refresh ile yeniler; yeni çerezleri hem yanıta hem bu isteğe yazar. */
async function tryRefresh(req, res) {
  const refreshToken = req.cookies?.admin_refresh;
  if (!refreshToken) return false;
  const result = await adminApi("/auth/refresh", {
    method: "POST",
    body: { refreshToken },
    userAgent: req.get("user-agent"),
  });
  // Başka sekme aynı anda yeniledi: tarayıcıda yeni çerezler zaten var; oturumu düşürme. [NEW-3]
  if (result.status === 409) return "race";
  const data = result.json?.data;
  if (!result.ok || !data?.accessToken) return false;
  setSessionCookies(res, data);
  req.cookies.admin_token = data.accessToken;
  req.cookies.admin_refresh = data.refreshToken;
  return true;
}

/** İki adımlı doğrulama kurulumu zorunluysa izin verilen yollar. */
const SETUP_ALLOWED = [/^\/security\/totp(\/|$)/, /^\/auth\//];

export async function requireAdminSession(req, res, next) {
  const wantsJson = req.path.includes("/api/") || req.get("accept")?.includes("application/json");
  const toLogin = () => {
    clearSessionCookies(res);
    if (wantsJson) return res.status(401).json({ success: false, message: "Oturumunuz sona erdi. Sayfayı yenileyip yeniden giriş yapın.", data: null });
    const next = req.method === "GET" && req.originalUrl !== "/" ? `?next=${encodeURIComponent(req.originalUrl)}` : "";
    return res.redirect(`/auth/login${next}`);
  };

  if (!req.cookies?.admin_token && !req.cookies?.admin_refresh) return toLogin();

  let me = req.cookies?.admin_token ? await adminApi("/auth/me", { cookies: cookieHeader(req) }) : { status: 401 };
  if (me.status === 401) {
    const refreshed = await tryRefresh(req, res);
    if (refreshed === "race") {
      // Tek seferlik yeniden deneme; ikinci kez yarış olursa girişe dön (döngü olmasın).
      if (req.method === "GET" && !req.query._r && !wantsJson) {
        const sep = req.originalUrl.includes("?") ? "&" : "?";
        return res.redirect(`${req.originalUrl}${sep}_r=1`);
      }
      if (wantsJson) {
        return res.status(409).json({ success: false, message: "Oturum başka bir sekmede yenilendi. Tekrar deneyin.", data: null });
      }
      if (req.method !== "GET") {
        // Çerezleri silme (diğer sekmenin yeni oturumu da gider); formu tekrar göndermesini iste.
        res.flash?.("warn", "Oturumunuz başka bir sekmede yenilendi. İşlemi tekrar yapın.");
        let back = "/";
        try {
          const ref = new URL(req.get("referer") || "", `${req.protocol}://${req.get("host")}`);
          if (ref.host === req.get("host")) back = ref.pathname + ref.search;
        } catch { /* varsayılan */ }
        return res.redirect(303, back);
      }
      return toLogin();
    }
    if (refreshed) me = await adminApi("/auth/me", { cookies: cookieHeader(req) });
  }
  if (me.fetchError) {
    res.status(503);
    return res.render("pages/unavailable", { title: "Servis kullanılamıyor", message: me.json.message });
  }
  if (!me.ok) return toLogin();

  const admin = me.json.data;
  const permissions = new Set(admin.permissions || []);
  req.admin = admin;
  res.locals.admin = admin;
  res.locals.can = (perm) => permissions.has(perm);

  if (admin.requiresTotpSetup && !SETUP_ALLOWED.some((re) => re.test(req.originalUrl))) {
    if (wantsJson) return res.status(403).json({ success: false, message: "Önce iki adımlı doğrulamayı kurun.", data: null });
    return res.redirect("/security/totp");
  }
  next();
}

/** Sayfa düzeyinde izin kontrolü; yetki yoksa açıklayıcı 403 sayfası. */
export function requirePermission(...perms) {
  return (req, res, next) => {
    if (perms.every((p) => res.locals.can?.(p))) return next();
    res.status(403);
    return res.render("pages/forbidden", { title: "Yetkiniz yok", admin: req.admin });
  };
}
