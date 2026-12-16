import express from "express";
import { api } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";
import { DEKONT_STATUS_TR } from "../utils/enumLabels.js";

const router = express.Router();

router.get("/dekonts", requirePermission("dekonts.view"), async (req, res) => {
  const status = DEKONT_STATUS_TR[req.query.status] ? req.query.status : undefined;
  const lowConfidence = req.query.lowConfidence === "true" ? "true" : undefined;
  const page = Math.max(1, Number(req.query.page) || 1);
  const [summary, list] = await Promise.all([
    api(req, "/dekonts/summary"),
    api(req, "/dekonts", { query: { status, lowConfidence, page, limit: 25 } }),
  ]);
  await renderPage(res, "ops-dekonts-body", {
    title: "Dekont kuyruğu",
    crumbs: [{ label: "Operasyon" }, { label: "Dekont kuyruğu" }],
    summary: summary.ok ? summary.json.data : null,
    items: list.ok ? list.json.data.items : [],
    pagination: list.ok ? list.json.data : {},
    filters: { status, lowConfidence },
    errors: collectErrors(summary, list),
  });
});

router.get("/tickets", requirePermission("tickets.view"), async (req, res) => {
  const moderation = ["reported", "needsReview"].includes(req.query.moderation) ? req.query.moderation : undefined;
  const status = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].includes(req.query.status) ? req.query.status : undefined;
  const page = Math.max(1, Number(req.query.page) || 1);
  const [summary, list] = await Promise.all([
    api(req, "/tickets/summary"),
    api(req, "/tickets", { query: { moderation, status, page, limit: 25 } }),
  ]);
  await renderPage(res, "ops-tickets-body", {
    title: "Talep moderasyonu",
    crumbs: [{ label: "Operasyon" }, { label: "Talep moderasyonu" }],
    summary: summary.ok ? summary.json.data : null,
    items: list.ok ? list.json.data.items : [],
    pagination: list.ok ? list.json.data : {},
    filters: { moderation, status },
    errors: collectErrors(summary, list),
  });
});

export default router;
