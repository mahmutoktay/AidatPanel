import express from "express";
import { api, apiMessage } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";

const router = express.Router();
const PLANS = ["monthly", "annual", "business_monthly", "business_annual"];
const pick = (v, list) => (list.includes(v) ? v : undefined);

router.get("/", requirePermission("customers.view"), async (req, res) => {
  const filters = {
    status: pick(req.query.status, ["ACTIVE", "TRIAL", "EXPIRED", "CANCELLED"]),
    plan: pick(req.query.plan, PLANS),
    platform: pick(req.query.platform, ["ios", "android", "admin_grant"]),
    expiringWithinDays: pick(req.query.expiringWithinDays, ["7", "14", "30"]),
    city: req.query.city ? String(req.query.city).trim() : undefined,
  };
  const page = Math.max(1, Number(req.query.page) || 1);
  const [list, overview] = await Promise.all([
    api(req, "/subscriptions", { query: { ...filters, page, limit: 25 } }),
    res.locals.can("dashboard.view") ? api(req, "/dashboard/overview", { query: { days: 30 } }) : null,
  ]);
  await renderPage(res, "subscriptions-body", {
    title: "Abonelikler",
    crumbs: [{ label: "Gelir" }, { label: "Abonelikler" }],
    items: list.ok ? list.json.data.items : [],
    pagination: list.ok ? list.json.data : {},
    revenue: overview?.ok ? overview.json.data.revenue : null,
    filters,
    errors: collectErrors(list),
  });
});

router.post("/grant", requirePermission("subscriptions.grant"), async (req, res) => {
  const { contact, durationDays, plan, reason } = req.body;
  const result = await api(req, "/subscriptions/grant", {
    method: "POST",
    body: { contact: String(contact || "").trim(), durationDays: Number(durationDays), plan: plan || undefined, reason },
  });
  res.flash(result.ok ? "ok" : "error", result.ok ? `${contact} için ${Number(durationDays)} günlük abonelik tanımlandı.` : apiMessage(result));
  res.redirect("/subscriptions");
});

router.get("/promos", requirePermission("customers.view"), async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const list = await api(req, "/promos", { query: { page, limit: 25 } });
  await renderPage(res, "promos-body", {
    title: "Promosyonlar",
    crumbs: [{ label: "Gelir" }, { label: "Promosyonlar" }],
    items: list.ok ? list.json.data.items : [],
    pagination: list.ok ? list.json.data : {},
    errors: collectErrors(list),
  });
});

router.post("/promos", requirePermission("promos.create"), async (req, res) => {
  const type = req.body.type === "DISCOUNT_PERCENT" ? "DISCOUNT_PERCENT" : "FREE_PERIOD";
  const result = await api(req, "/promos", {
    method: "POST",
    body: {
      contact: String(req.body.contact || "").trim(),
      type,
      plan: req.body.plan || undefined,
      durationDays: type === "FREE_PERIOD" && req.body.durationDays ? Number(req.body.durationDays) : undefined,
      discountPercent: type === "DISCOUNT_PERCENT" && req.body.discountPercent ? Number(req.body.discountPercent) : undefined,
      reason: req.body.reason,
    },
  });
  res.flash(result.ok ? "ok" : "error", result.ok ? "Promosyon oluşturuldu." : apiMessage(result));
  res.redirect("/subscriptions/promos");
});

export default router;
