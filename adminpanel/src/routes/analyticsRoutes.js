import express from "express";
import { api, apiMessage } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";

const router = express.Router();
const PERIODS = [7, 30, 90];

/** Kullanım ve büyüme: günlük/aylık aktif kullanıcı + dönem huni ve etkileşim. */
router.get("/analytics", requirePermission("analytics.view"), async (req, res) => {
  const days = PERIODS.includes(Number(req.query.days)) ? Number(req.query.days) : 30;
  const role = ["MANAGER", "RESIDENT"].includes(req.query.role) ? req.query.role : undefined;
  const [active, overview] = await Promise.all([
    api(req, "/analytics/active-users", { query: { period: "day", role, days } }),
    res.locals.can("dashboard.view") ? api(req, "/dashboard/overview", { query: { days } }) : null,
  ]);
  const rows = active.ok ? active.json.data : [];
  const dates = [...new Set(rows.map((r) => r.date))].sort();
  const seriesFor = (r) => dates.map((d) => rows.find((x) => x.date === d && x.role === r)?.activeUsers ?? 0);
  await renderPage(res, "analytics-body", {
    title: "Kullanım ve büyüme",
    crumbs: [{ label: "Analitik" }, { label: "Kullanım ve büyüme" }],
    days,
    periods: PERIODS,
    role,
    dates,
    managers: seriesFor("MANAGER"),
    residents: seriesFor("RESIDENT"),
    o: overview?.ok ? overview.json.data : null,
    errors: collectErrors(active, overview),
    includeCharts: true,
  });
});

/** Toplu bildirim gönderimi. */
router.get("/broadcast", requirePermission("notifications.broadcast"), async (req, res) => {
  await renderPage(res, "broadcast-body", {
    title: "Bildirim gönder",
    crumbs: [{ label: "Operasyon" }, { label: "Bildirim gönder" }],
  });
});

function segmentFrom(body) {
  return {
    role: ["MANAGER", "RESIDENT"].includes(body.segmentRole) ? body.segmentRole : undefined,
    plan: body.segmentPlan || undefined,
    city: body.segmentCity ? String(body.segmentCity).trim() : undefined,
    expiringWithinDays: body.expiringWithinDays ? Number(body.expiringWithinDays) : undefined,
  };
}

router.post("/broadcast/preview", requirePermission("notifications.broadcast"), async (req, res) => {
  const result = await api(req, "/notifications/preview", { method: "POST", body: { segment: segmentFrom(req.body) } });
  res.status(result.ok ? 200 : result.status || 502).json(result.ok ? result.json : { success: false, message: apiMessage(result), data: null });
});

router.post("/broadcast", requirePermission("notifications.broadcast"), async (req, res) => {
  const result = await api(req, "/notifications/broadcast", {
    method: "POST",
    body: { title: String(req.body.title || "").trim(), body: String(req.body.body || "").trim(), segment: segmentFrom(req.body) },
  });
  if (!result.ok) {
    res.flash("error", apiMessage(result, "Bildirim gönderilemedi."));
  } else {
    const d = result.json.data || {};
    res.flash(
      d.recipientCount ? "ok" : "warn",
      d.recipientCount
        ? `${d.recipientCount} kişiye gönderildi: ${d.pushSent || 0} telefona ulaştı, ${d.pushFailed || 0} başarısız, ${d.pushSkipped || 0} kişinin bildirim izni yok. Bildirim uygulama içi kutularına da eklendi.`
        : "Seçilen hedef kitlede kullanıcı bulunamadı; bildirim gönderilmedi."
    );
  }
  res.redirect("/broadcast");
});

/** Eski yol */
router.post("/analytics/broadcast", (req, res) => res.redirect(307, "/broadcast"));

export default router;
