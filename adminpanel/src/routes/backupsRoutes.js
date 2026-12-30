import express from "express";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { api, apiMessage, API_BASE, cookieHeader } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";

const router = express.Router();
const UUID = /^[0-9a-f-]{36}$/i;

router.use(requirePermission("backups.manage"));

router.get("/", async (req, res) => {
  const result = await api(req, "/backups");
  await renderPage(res, "backups-body", {
    title: "Yedekler",
    crumbs: [{ label: "Sistem" }, { label: "Yedekler" }],
    backups: result.ok ? result.json.data : [],
    errors: collectErrors(result),
  });
});

router.post("/create", async (req, res) => {
  const result = await api(req, "/backups/create", { method: "POST" });
  res.flash(result.ok ? "ok" : "error", result.ok ? "Yedekleme başlatıldı. Birkaç dakika içinde listede tamamlandı olarak görünür." : apiMessage(result, "Yedekleme başlatılamadı."));
  res.redirect("/backups");
});

router.post("/:id/download-token", async (req, res) => {
  if (!UUID.test(req.params.id)) return res.redirect("/backups");
  const result = await api(req, `/backups/${req.params.id}/download-token`, { method: "POST" });
  const token = result.json?.data?.token;
  if (!result.ok || !token) {
    res.flash("error", apiMessage(result, "İndirme bağlantısı oluşturulamadı."));
    return res.redirect("/backups");
  }
  res.redirect(`/backups/${req.params.id}/download?token=${encodeURIComponent(token)}`);
});

router.get("/:id/download", async (req, res) => {
  const token = req.query.token;
  if (!UUID.test(req.params.id) || !token) {
    res.flash("error", "İndirme bağlantısı geçersiz. Listeden yeniden İndir'e basın.");
    return res.redirect("/backups");
  }
  try {
    const url = `${API_BASE}/backups/${req.params.id}/download?token=${encodeURIComponent(token)}`;
    const response = await fetch(url, { headers: { Cookie: cookieHeader(req), "X-Forwarded-For": req.ip } });
    if (!response.ok || !response.body) {
      const body = await response.json().catch(() => ({}));
      res.flash("error", body.message || "Yedek indirilemedi.");
      return res.redirect("/backups");
    }
    res.setHeader("Content-Type", response.headers.get("content-type") || "application/gzip");
    const disposition = response.headers.get("content-disposition");
    if (disposition) res.setHeader("Content-Disposition", disposition);
    res.setHeader("Cache-Control", "no-store");
    await pipeline(Readable.fromWeb(response.body), res);
  } catch (err) {
    console.error(`[backups] indirme hatası: ${err.message}`);
    if (!res.headersSent) {
      res.flash("error", "Yedek indirilemedi. Bağlantı kesildi; tekrar deneyin.");
      res.redirect("/backups");
    }
  }
});

export default router;
