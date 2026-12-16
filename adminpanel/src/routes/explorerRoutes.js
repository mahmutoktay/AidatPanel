import express from "express";
import { api } from "../services/apiClient.js";
import { renderPage, collectErrors } from "../utils/renderPage.js";
import { requirePermission } from "../middleware/requireAdminSession.js";

const router = express.Router();
const UUID = /^[0-9a-f-]{36}$/i;
const id = (v) => (UUID.test(String(v || "")) ? String(v) : null);

/**
 * Bina gezgini: yönetici → bina → daire. Seçim URL'de tutulur (paylaşılabilir, geri tuşu çalışır).
 * ?focus=yöneticiId &building=binaId &apartment=daireId
 */
router.get("/", requirePermission("customers.view"), async (req, res) => {
  const q = req.query.q ? String(req.query.q) : undefined;
  const page = Math.max(1, Number(req.query.page) || 1);
  let managerId = id(req.query.focus);
  let buildingId = id(req.query.building);
  const apartmentId = id(req.query.apartment);

  const apartment = apartmentId ? await api(req, `/hierarchy/apartments/${apartmentId}`) : null;
  if (apartment?.ok) {
    buildingId = buildingId || apartment.json.data.building?.id;
    managerId = managerId || apartment.json.data.building?.manager?.id;
  }
  const building = buildingId ? await api(req, `/hierarchy/buildings/${buildingId}`) : null;
  if (building?.ok) managerId = managerId || building.json.data.manager?.id;

  const [managers, manager] = await Promise.all([
    api(req, "/hierarchy/managers", { query: { q, page, limit: 20 } }),
    managerId ? api(req, `/hierarchy/managers/${managerId}`) : null,
  ]);

  await renderPage(res, "explorer-body", {
    title: "Bina gezgini",
    crumbs: [{ label: "Müşteriler" }, { label: "Bina gezgini" }],
    q,
    managers: managers.ok ? managers.json.data.items : [],
    pagination: managers.ok ? managers.json.data : {},
    manager: manager?.ok ? manager.json.data : null,
    building: building?.ok ? building.json.data : null,
    apartment: apartment?.ok ? apartment.json.data : null,
    sel: { managerId, buildingId, apartmentId },
    errors: collectErrors(managers, manager, building, apartment),
  });
});

export default router;
