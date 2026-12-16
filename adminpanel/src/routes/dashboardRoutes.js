import express from "express";
import { api } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";

const router = express.Router();
const PERIODS = [7, 30, 90];

/** Eski yollar (backend uyarıları /growth'a işaret ediyor) yeni sayfalara çevrilir. */
export function mapLegacyHref(href) {
  return String(href || "/")
    .replace(/^\/growth/, "/subscriptions")
    .replace(/^\/search\?role=MANAGER&hasSubscription=false/, "/customers?hasSubscription=false");
}

router.get("/", requirePermission("dashboard.view"), async (req, res) => {
  const days = PERIODS.includes(Number(req.query.days)) ? Number(req.query.days) : 30;
  const can = res.locals.can;
  const [overview, alerts, health] = await Promise.all([
    api(req, "/dashboard/overview", { query: { days } }),
    api(req, "/dashboard/alerts"),
    can("system.view") ? api(req, "/system/health") : null,
  ]);

  const attention = (alerts.ok ? alerts.json.data || [] : []).map((a) => ({ ...a, href: mapLegacyHref(a.href) }));
  const o = overview.ok ? overview.json.data : null;
  if (o?.dekonts?.stuckProcessing) {
    attention.push({ severity: "danger", count: o.dekonts.stuckProcessing, label: "15 dakikadan uzun süredir işlenen dekont", href: "/system" });
  }
  if (o?.tickets?.reported) {
    attention.push({ severity: "warning", count: o.tickets.reported, label: "Şikâyet edilen talep", href: "/ops/tickets?moderation=reported" });
  }
  const h = health?.ok ? health.json.data : null;
  if (h?.backups && (h.backups.ageHours === null || h.backups.ageHours > 30)) {
    const days = h.backups.ageHours === null ? null : Math.floor(h.backups.ageHours / 24);
    attention.push({
      severity: "danger",
      count: "!",
      label: days === null ? "Hiç başarılı yedek yok" : `Son başarılı yedek ${days ? `${days} gün` : `${Math.round(h.backups.ageHours)} saat`} önce alındı`,
      href: "/backups",
    });
  }
  if (h?.admin?.lockedAccounts) {
    attention.push({ severity: "warning", count: h.admin.lockedAccounts, label: "Kilitli ekip hesabı", href: "/team" });
  }

  await renderPage(res, "dashboard-body", {
    title: "Genel bakış",
    days,
    periods: PERIODS,
    o,
    attention,
    errors: collectErrors(overview, alerts),
    includeCharts: true,
  });
});

export default router;
