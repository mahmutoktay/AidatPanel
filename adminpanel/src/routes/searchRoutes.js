import express from "express";
import { api } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";

const router = express.Router();

/** Kişi arama: yöneticiler ve sakinler birlikte ya da role göre, sayfalı. */
router.get("/", requirePermission("customers.view"), async (req, res) => {
  const q = req.query.q ? String(req.query.q).trim() : "";
  const role = ["MANAGER", "RESIDENT"].includes(req.query.role) ? req.query.role : "";
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = role ? 25 : 10;

  const [managers, residents] = await Promise.all([
    role !== "RESIDENT" ? api(req, "/users", { query: { q: q || undefined, role: "MANAGER", page, limit } }) : null,
    role !== "MANAGER" ? api(req, "/residents", { query: { q: q || undefined, page, limit } }) : null,
  ]);

  await renderPage(res, "search-body", {
    title: "Kişi arama",
    crumbs: [{ label: "Müşteriler" }, { label: "Kişi arama" }],
    q,
    role,
    managers: managers?.ok ? managers.json.data : null,
    residents: residents?.ok ? residents.json.data : null,
    errors: collectErrors(managers, residents),
  });
});

export default router;
