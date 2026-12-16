import express from "express";
import { api, apiMessage } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";

const router = express.Router();
const UUID = /^[0-9a-f-]{36}$/i;

/** Yönetici listesi (müşteriler). */
router.get("/customers", requirePermission("customers.view"), async (req, res) => {
  const { q, hasSubscription, deleted } = req.query;
  const page = Math.max(1, Number(req.query.page) || 1);
  const list = await api(req, "/users", {
    query: { q, role: "MANAGER", hasSubscription, deleted, page, limit: 25 },
  });
  await renderPage(res, "customers-body", {
    title: "Yöneticiler",
    crumbs: [{ label: "Müşteriler" }, { label: "Yöneticiler" }],
    users: list.ok ? list.json.data.items : [],
    pagination: list.ok ? list.json.data : {},
    filters: { q, hasSubscription, deleted },
    errors: collectErrors(list),
  });
});

/** Kişi detayı: yönetici için sağlık puanı ve zaman çizelgesi, sakin için ödeme alışkanlığı. */
router.get("/users/:id", requirePermission("customers.view"), async (req, res, next) => {
  if (!UUID.test(req.params.id)) return next();
  const user = await api(req, `/users/${req.params.id}`);
  if (!user.ok) {
    if (user.status === 404) return next();
    res.flash("error", apiMessage(user, "Kişi bilgisi yüklenemedi."));
    return res.redirect("/customers");
  }
  const u = user.json.data;
  const [health, habits] = await Promise.all([
    u.role === "MANAGER" && !u.deletedAt ? api(req, `/hierarchy/managers/${u.id}/health`) : null,
    u.role === "RESIDENT" && u.apartment ? api(req, `/residents/${u.id}/payment-habits`) : null,
  ]);
  await renderPage(res, "user-detail-body", {
    title: u.name || "Kişi",
    crumbs: [
      { label: "Müşteriler" },
      u.role === "MANAGER" ? { label: "Yöneticiler", href: "/customers" } : { label: "Kişi arama", href: "/search?role=RESIDENT" },
      { label: u.name || "Kişi" },
    ],
    user: u,
    health: health?.ok ? health.json.data : null,
    habits: habits?.ok ? habits.json.data : null,
    errors: collectErrors(health, habits?.status === 404 ? null : habits),
  });
});

function back(req, id) {
  return `/users/${id}`;
}

router.post("/users/:id/grant", requirePermission("subscriptions.grant"), async (req, res) => {
  const result = await api(req, `/subscriptions/${req.params.id}/grant`, {
    method: "POST",
    body: { durationDays: Number(req.body.durationDays), plan: req.body.plan || undefined, reason: req.body.reason },
  });
  res.flash(result.ok ? "ok" : "error", result.ok ? `${Number(req.body.durationDays)} günlük abonelik tanımlandı.` : apiMessage(result));
  res.redirect(back(req, req.params.id));
});

router.post("/users/:id/promo", requirePermission("promos.create"), async (req, res) => {
  const result = await api(req, "/promos", {
    method: "POST",
    body: {
      userId: req.params.id,
      type: req.body.type,
      plan: req.body.plan || undefined,
      durationDays: req.body.type === "FREE_PERIOD" && req.body.durationDays ? Number(req.body.durationDays) : undefined,
      discountPercent: req.body.type === "DISCOUNT_PERCENT" && req.body.discountPercent ? Number(req.body.discountPercent) : undefined,
      reason: req.body.reason,
    },
  });
  res.flash(result.ok ? "ok" : "error", result.ok ? "Promosyon oluşturuldu." : apiMessage(result));
  res.redirect(back(req, req.params.id));
});

router.post("/users/:id/reset-password", requirePermission("users.resetPassword"), async (req, res) => {
  const result = await api(req, `/users/${req.params.id}/reset-password`, { method: "POST" });
  res.flash(result.ok ? "ok" : "error", result.ok ? result.json.message || "Şifre sıfırlama bağlantısı gönderildi." : apiMessage(result));
  res.redirect(back(req, req.params.id));
});

router.post("/users/:id/close-account", requirePermission("users.close"), async (req, res) => {
  const result = await api(req, `/users/${req.params.id}/close-account`, {
    method: "POST",
    body: { reason: req.body.reason, forceManager: req.body.forceManager === "on" },
  });
  if (!result.ok) {
    res.flash("error", apiMessage(result));
    return res.redirect(back(req, req.params.id));
  }
  res.flash("ok", "Hesap kapatıldı ve kişisel veriler anonimleştirildi.");
  res.redirect("/customers");
});

/** Eski adres: /users → /customers */
router.get("/users", (req, res) => {
  const qs = new URLSearchParams(req.query).toString();
  res.redirect(req.query.role === "RESIDENT" ? `/search?${qs}` : `/customers${qs ? `?${qs}` : ""}`);
});

export default router;
