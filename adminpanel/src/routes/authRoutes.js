import express from "express";
import { adminApi, api, apiMessage, clientContext, cookieHeader } from "../services/apiClient.js";
import { sessionCookieOptions } from "../middleware/csrf.js";
import { setSessionCookies, clearSessionCookies } from "../middleware/requireAdminSession.js";

const router = express.Router();
const CHALLENGE_COOKIE = "admin_challenge";

/**
 * Yalnız panel içi göreli yollara dönülür (açık yönlendirme yok).
 * Tarayıcılar `/\\evil.com` adresini `//evil.com` gibi çözdüğü için ters bölü ve kontrol karakterleri reddedilir;
 * son kontrol olarak adres sahte bir kök üzerinde çözülüp kökün değişmediği doğrulanır. [NEW-1]
 */
export function safeNext(value) {
  const v = String(value || "");
  if (!v.startsWith("/") || v.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(v)) return "/";
  try {
    const url = new URL(v, "http://panel.invalid");
    if (url.origin !== "http://panel.invalid" || url.pathname.startsWith("/auth/")) return "/";
    return url.pathname + url.search + url.hash;
  } catch {
    return "/";
  }
}

function renderAuth(res, view, data = {}, status = 200) {
  res.status(status).render("pages/auth", { title: "Giriş", error: null, view, ...data });
}

router.get("/login", (req, res) => {
  if (req.cookies?.admin_token) return res.redirect(safeNext(req.query.next));
  renderAuth(res, "login", { next: safeNext(req.query.next), email: "", reason: req.query.reason });
});

router.post("/login", async (req, res) => {
  const email = String(req.body.email || "").trim();
  const next = safeNext(req.body.next);
  const result = await adminApi("/auth/login", {
    method: "POST",
    body: { email, password: req.body.password || "" },
    ...clientContext(req),
  });

  if (!result.ok) {
    return renderAuth(res, "login", { error: apiMessage(result, "Giriş yapılamadı."), email, next }, result.status === 429 ? 429 : 401);
  }

  const data = result.json.data || {};
  if (data.stage === "totp") {
    res.cookie(CHALLENGE_COOKIE, data.challengeToken, { ...sessionCookieOptions(), maxAge: 5 * 60 * 1000 });
    return res.redirect(`/auth/login/totp?next=${encodeURIComponent(next)}`);
  }
  setSessionCookies(res, data);
  res.redirect(data.admin?.requiresTotpSetup ? "/security/totp" : next);
});

router.get("/login/totp", (req, res) => {
  if (!req.cookies?.[CHALLENGE_COOKIE]) return res.redirect("/auth/login?reason=expired");
  renderAuth(res, "totp", { title: "İki adımlı doğrulama", next: safeNext(req.query.next), recovery: req.query.mode === "recovery" });
});

router.post("/login/totp", async (req, res) => {
  const challengeToken = req.cookies?.[CHALLENGE_COOKIE];
  const next = safeNext(req.body.next);
  const recovery = req.body.mode === "recovery";
  if (!challengeToken) return res.redirect("/auth/login?reason=expired");

  const body = recovery
    ? { challengeToken, recoveryCode: String(req.body.recoveryCode || "").trim() }
    : { challengeToken, code: String(req.body.code || "").replace(/\s/g, "") };
  const result = await adminApi("/auth/login/totp", { method: "POST", body, ...clientContext(req) });

  if (!result.ok) {
    if (result.status === 401 && /yeniden giriş/i.test(result.json?.message || "")) {
      res.clearCookie(CHALLENGE_COOKIE, { path: "/" });
      return res.redirect("/auth/login?reason=expired");
    }
    return renderAuth(res, "totp", { title: "İki adımlı doğrulama", error: apiMessage(result, "Kod doğrulanamadı."), next, recovery }, 401);
  }
  res.clearCookie(CHALLENGE_COOKIE, { path: "/" });
  setSessionCookies(res, result.json.data);
  res.redirect(next);
});

router.get("/invite/:token", async (req, res) => {
  const result = await adminApi(`/auth/invite/${encodeURIComponent(req.params.token)}`, clientContext(req));
  if (!result.ok) {
    return renderAuth(res, "invite-invalid", { title: "Bağlantı geçersiz", error: apiMessage(result, "Bu bağlantı geçersiz.") }, result.status || 410);
  }
  renderAuth(res, "invite", { title: "Hesabınızı oluşturun", invite: result.json.data, token: req.params.token });
});

router.post("/invite/:token", async (req, res) => {
  const token = req.params.token;
  const { name, password, passwordConfirm } = req.body;
  const info = await adminApi(`/auth/invite/${encodeURIComponent(token)}`, clientContext(req));
  if (!info.ok) {
    return renderAuth(res, "invite-invalid", { title: "Bağlantı geçersiz", error: apiMessage(info, "Bu bağlantı geçersiz.") }, 410);
  }
  if (password !== passwordConfirm) {
    return renderAuth(res, "invite", { title: "Hesabınızı oluşturun", invite: info.json.data, token, name, error: "Şifreler birbiriyle aynı değil." }, 400);
  }
  const result = await adminApi("/auth/invite/accept", {
    method: "POST",
    body: { token, name: name || undefined, password },
    ...clientContext(req),
  });
  if (!result.ok) {
    return renderAuth(res, "invite", { title: "Hesabınızı oluşturun", invite: info.json.data, token, name, error: apiMessage(result) }, 400);
  }
  clearSessionCookies(res);
  if (result.json.data?.stage === "password_set") {
    // İki adımlı doğrulaması açık hesap: bağlantı yalnız şifreyi değiştirir, giriş kodla yapılır. [NEW-2]
    return res.redirect("/auth/login?reason=password_set");
  }
  setSessionCookies(res, result.json.data);
  res.flash?.("ok", "Hoş geldiniz. Hesabınız hazır.");
  res.redirect(result.json.data?.admin?.requiresTotpSetup ? "/security/totp" : "/");
});

router.post("/logout", async (req, res) => {
  if (req.cookies?.admin_token) await api(req, "/auth/logout", { method: "POST" });
  clearSessionCookies(res);
  res.redirect("/auth/login?reason=logout");
});

export { cookieHeader };
export default router;
