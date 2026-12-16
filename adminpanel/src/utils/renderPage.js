import path from "path";
import { fileURLToPath } from "url";
import ejs from "ejs";
import { api } from "../services/apiClient.js";
import * as labels from "./enumLabels.js";
import * as fmt from "./format.js";
import { safeJson } from "./safeJson.js";
import { visibleNav, isActive } from "./nav.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const viewsDir = path.join(__dirname, "../views");

let alertCache = { at: 0, data: null };

/** Kenar çubuğu sayaçları (60 sn önbellek; tüm ekip için aynı veri). */
async function sidebarAlerts(req, can) {
  if (!can("dashboard.view")) return {};
  if (Date.now() - alertCache.at < 60_000 && alertCache.data) return alertCache.data;
  const res = await api(req, "/dashboard/alerts");
  if (!res.ok) return alertCache.data || {};
  const counts = {};
  for (const a of res.json?.data || []) {
    if (a.href?.startsWith("/ops/dekonts") && a.severity === "danger") counts.dekonts = a.count;
    if (a.href?.startsWith("/growth?expiring")) counts.subscriptions = a.count;
  }
  alertCache = { at: Date.now(), data: counts };
  return counts;
}

/**
 * Sayfa çizer. data: { title, crumbs?: [{label, href?}], errors?: string[], includeCharts?, ... }
 */
export async function renderPage(res, partial, data) {
  const req = res.req;
  const can = res.locals.can || (() => false);
  const [notifRes, counts] = await Promise.all([
    data.notifications !== undefined ? null : api(req, "/notifications"),
    sidebarAlerts(req, can),
  ]);
  const notifications = data.notifications ?? (notifRes?.ok ? notifRes.json?.data || [] : []);
  const currentPath = data.currentPath || req.path;

  const pageData = {
    ...res.locals,
    labels,
    fmt,
    safeJson,
    errors: [],
    crumbs: [],
    ...data,
    currentPath,
  };
  const content = await ejs.renderFile(path.join(viewsDir, "partials", `${partial}.ejs`), pageData, {
    views: [path.join(viewsDir, "partials")],
  });
  res.render("pages/layout-page", {
    ...pageData,
    notifications,
    nav: visibleNav(can),
    isActive,
    navCounts: counts,
    content,
  });
}

/** API sonuçlarından kullanıcıya gösterilecek hata listesi. */
export function collectErrors(...results) {
  const msgs = results
    .filter((r) => r && !r.ok)
    .map((r) => (r.status === 403 ? "Bu verinin bir kısmını görme yetkiniz yok." : r.json?.message || "Veri yüklenemedi."));
  return [...new Set(msgs)];
}
