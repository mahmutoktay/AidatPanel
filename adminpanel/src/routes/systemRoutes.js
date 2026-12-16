import express from "express";
import { api, apiMessage } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";
import { ADMIN_ROLE_TR } from "../utils/enumLabels.js";

const router = express.Router();
const UUID = /^[0-9a-f-]{36}$/i;
const validId = (req, res, next) => (UUID.test(req.params.id) ? next() : res.status(404).render("pages/not-found", { title: "Sayfa bulunamadı" }));

/* ---------------- Ekip ---------------- */

router.get("/team", requirePermission("team.manage"), async (req, res) => {
  const team = await api(req, "/team");
  await renderPage(res, "team-body", {
    title: "Ekip",
    crumbs: [{ label: "Sistem" }, { label: "Ekip" }],
    members: team.ok ? team.json.data.members : [],
    invites: team.ok ? team.json.data.invites : [],
    errors: collectErrors(team),
  });
});

/** Bağlantı yalnız bir kez gösterilir: flash çerezine eklenir. */
function flashResult(res, result, okText) {
  if (!result.ok) return res.flash("error", apiMessage(result));
  const link = result.json.data?.link;
  res.flash(result.json.data?.emailSent === false ? "warn" : "ok", result.json.message || okText, link ? { link } : {});
}

router.post("/team/invites", requirePermission("team.manage"), async (req, res) => {
  const result = await api(req, "/team/invites", {
    method: "POST",
    body: { email: String(req.body.email || "").trim(), name: req.body.name ? String(req.body.name).trim() : undefined, role: req.body.role },
  });
  flashResult(res, result, "Davet oluşturuldu.");
  res.redirect("/team");
});

router.post("/team/invites/:id/revoke", requirePermission("team.manage"), validId, async (req, res) => {
  const result = await api(req, `/team/invites/${req.params.id}`, { method: "DELETE" });
  res.flash(result.ok ? "ok" : "error", result.ok ? "Davet iptal edildi." : apiMessage(result));
  res.redirect("/team");
});

router.post("/team/:id", requirePermission("team.manage"), validId, async (req, res) => {
  const body = {};
  if (ADMIN_ROLE_TR[req.body.role]) body.role = req.body.role;
  if (req.body.isActive === "true" || req.body.isActive === "false") body.isActive = req.body.isActive === "true";
  const result = await api(req, `/team/${req.params.id}`, { method: "PATCH", body });
  res.flash(result.ok ? "ok" : "error", result.ok ? result.json.message : apiMessage(result));
  res.redirect("/team");
});

const MEMBER_ACTIONS = {
  "password-link": "Bağlantı oluşturuldu.",
  "reset-totp": "İki adımlı doğrulama sıfırlandı.",
  unlock: "Hesap kilidi kaldırıldı.",
  "revoke-sessions": "Üyenin oturumları kapatıldı.",
};

router.post("/team/:id/:action", requirePermission("team.manage"), validId, async (req, res, next) => {
  const okText = MEMBER_ACTIONS[req.params.action];
  if (!okText) return next();
  const result = await api(req, `/team/${req.params.id}/${req.params.action}`, { method: "POST" });
  flashResult(res, result, okText);
  res.redirect("/team");
});

/* ---------------- Hesap güvenliği (kendi hesabım) ---------------- */

router.get("/security", async (req, res) => {
  const sessions = await api(req, "/auth/sessions");
  await renderPage(res, "security-body", {
    title: "Hesap güvenliği",
    crumbs: [{ label: "Sistem" }, { label: "Hesap güvenliği" }],
    sessions: sessions.ok ? sessions.json.data : [],
    errors: collectErrors(sessions),
  });
});

router.post("/security/password", async (req, res) => {
  const { currentPassword, newPassword, newPasswordConfirm } = req.body;
  if (newPassword !== newPasswordConfirm) {
    res.flash("error", "Yeni şifreler birbiriyle aynı değil.");
    return res.redirect("/security");
  }
  const result = await api(req, "/auth/password", { method: "POST", body: { currentPassword, newPassword } });
  res.flash(result.ok ? "ok" : "error", result.ok ? result.json.message : apiMessage(result));
  res.redirect("/security");
});

router.get("/security/totp", async (req, res) => {
  if (req.admin.totpEnabled) return res.redirect("/security");
  const setup = await api(req, "/auth/totp/setup", { method: "POST" });
  if (!setup.ok) {
    res.flash("error", apiMessage(setup, "Kurulum başlatılamadı."));
    return res.redirect("/security");
  }
  await renderPage(res, "totp-setup-body", {
    title: "İki adımlı doğrulamayı kur",
    crumbs: [{ label: "Hesap güvenliği", href: "/security" }, { label: "İki adımlı doğrulama" }],
    setup: setup.json.data,
    forced: req.admin.requiresTotpSetup,
  });
});

router.post("/security/totp/enable", async (req, res) => {
  const result = await api(req, "/auth/totp/enable", { method: "POST", body: { code: String(req.body.code || "").replace(/\s/g, "") } });
  if (!result.ok) {
    res.flash("error", apiMessage(result));
    return res.redirect("/security/totp");
  }
  await renderPage(res, "recovery-codes-body", {
    title: "Kurtarma kodları",
    crumbs: [{ label: "Hesap güvenliği", href: "/security" }, { label: "Kurtarma kodları" }],
    codes: result.json.data.recoveryCodes,
    message: result.json.message,
  });
});

router.post("/security/totp/recovery-codes", async (req, res) => {
  const result = await api(req, "/auth/totp/recovery-codes", { method: "POST", body: { code: String(req.body.code || "").replace(/\s/g, "") } });
  if (!result.ok) {
    res.flash("error", apiMessage(result));
    return res.redirect("/security");
  }
  await renderPage(res, "recovery-codes-body", {
    title: "Kurtarma kodları",
    crumbs: [{ label: "Hesap güvenliği", href: "/security" }, { label: "Kurtarma kodları" }],
    codes: result.json.data.recoveryCodes,
    message: result.json.message,
  });
});

router.post("/security/totp/disable", async (req, res) => {
  const result = await api(req, "/auth/totp/disable", {
    method: "POST",
    body: { password: req.body.password || "", code: String(req.body.code || "").replace(/\s/g, "") },
  });
  res.flash(result.ok ? "ok" : "error", result.ok ? result.json.message : apiMessage(result));
  res.redirect("/security");
});

router.post("/security/sessions/revoke-others", async (req, res) => {
  const result = await api(req, "/auth/sessions/revoke-others", { method: "POST" });
  res.flash(result.ok ? "ok" : "error", result.ok ? result.json.message : apiMessage(result));
  res.redirect("/security");
});

router.post("/security/sessions/:id/revoke", validId, async (req, res) => {
  const result = await api(req, `/auth/sessions/${req.params.id}`, { method: "DELETE" });
  res.flash(result.ok ? "ok" : "error", result.ok ? result.json.message : apiMessage(result));
  res.redirect("/security");
});

/* ---------------- Sistem durumu ---------------- */

router.get("/system", requirePermission("system.view"), async (req, res) => {
  const health = await api(req, "/system/health");
  await renderPage(res, "system-body", {
    title: "Sistem durumu",
    crumbs: [{ label: "Sistem" }, { label: "Sistem durumu" }],
    h: health.ok ? health.json.data : null,
    errors: collectErrors(health),
  });
});

/* ---------------- CSV dışa aktarma ---------------- */

router.get("/export/:kind", requirePermission("data.export"), async (req, res) => {
  if (!["managers", "subscriptions", "audit"].includes(req.params.kind)) {
    return res.status(404).render("pages/not-found", { title: "Sayfa bulunamadı" });
  }
  const result = await api(req, `/export/${req.params.kind}`);
  if (!result.ok) {
    res.flash("error", apiMessage(result, "Dışa aktarma yapılamadı."));
    let back = "/";
    try {
      const ref = new URL(req.get("referer") || "", `${req.protocol}://${req.get("host")}`);
      if (ref.host === req.get("host")) back = ref.pathname + ref.search;
    } catch {
      /* geçersiz referer */
    }
    return res.redirect(back);
  }
  const { filename, csv } = result.json.data;
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="${String(filename).replace(/[^\w.-]/g, "_")}"`);
  res.setHeader("Cache-Control", "no-store");
  res.send(csv);
});

export default router;
