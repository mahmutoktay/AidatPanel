import express from "express";
import { api } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";
import { AUDIT_ACTION_TR } from "../utils/enumLabels.js";

const router = express.Router();

router.get("/", requirePermission("audit.view"), async (req, res) => {
  const action = AUDIT_ACTION_TR[req.query.action] ? req.query.action : undefined;
  const adminId = /^[0-9a-f-]{36}$/i.test(String(req.query.adminId || "")) ? req.query.adminId : undefined;
  const page = Math.max(1, Number(req.query.page) || 1);
  const [logs, team] = await Promise.all([
    api(req, "/audit-logs", { query: { action, adminId, page, limit: 30 } }),
    res.locals.can("team.manage") ? api(req, "/team") : null,
  ]);
  await renderPage(res, "audit-body", {
    title: "Denetim kayıtları",
    crumbs: [{ label: "Sistem" }, { label: "Denetim kayıtları" }],
    logs: logs.ok ? logs.json.data.items : [],
    pagination: logs.ok ? logs.json.data : {},
    members: team?.ok ? team.json.data.members : [],
    filters: { action, adminId },
    errors: collectErrors(logs),
  });
});

export default router;
