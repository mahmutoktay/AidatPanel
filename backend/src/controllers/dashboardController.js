/**
 * Dashboard Aggregation Controller
 *
 * Tek endpoint'te dashboard için gerekli tüm özet verileri döner.
 * N+1 API çağrısı problemini çözer — 6 paralel istek yerine 1 istek.
 *
 * GET /api/v1/buildings/:id/dashboard-summary
 */

import { asyncHandler } from "../utils/asyncHandler.js";
import { assertManagerOwnsBuilding } from "../utils/access.js";
import {
  getBuildingDashboardCounts,
  getDashboardSummaryService,
} from "../services/dashboardService.js";

/**
 * Bina dashboard özeti — aidat, gider, bildirim, ticket, dekont sayıları.
 * Yalnızca yönetici (bina sahibi) erişebilir.
 */
export const getDashboardSummary = asyncHandler(async (req, res) => {
  const buildingId = req.params.id;
  const managerId = req.user.id;

  // Yönetici bina sahipliği doğrulaması
  await assertManagerOwnsBuilding(buildingId, managerId);

  const data = await getDashboardSummaryService(buildingId, managerId);
  res.json({ success: true, data });
});

/**
 * Çoklu bina dashboard özeti — 1 API çağrısında tüm binaların özetini döner.
 * N+1 problemini çözmek için: Flutter tek istekle tüm binaların verisini alır.
 *
 * POST /api/v1/buildings/dashboard-summary/batch
 * Body: { buildingIds: ["id1", "id2", ...] }
 */
export const getBatchDashboardSummary = asyncHandler(async (req, res) => {
  const { buildingIds } = req.body;
  const managerId = req.user.id;

  if (!Array.isArray(buildingIds) || buildingIds.length === 0) {
    return res.status(400).json({ success: false, message: "buildingIds array gerekli." });
  }
  if (buildingIds.length > 50) {
    return res.status(400).json({ success: false, message: "En fazla 50 bina sorgulanabilir." });
  }

  // Tüm binaları paralel sorgula
  const results = await Promise.allSettled(
    buildingIds.map(async (buildingId) => {
      // Sahiplik kontrolü
      await assertManagerOwnsBuilding(buildingId, managerId);

      const counts = await getBuildingDashboardCounts(buildingId);
      return { buildingId, ...counts };
    })
  );

  const data = {};
  const warnings = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      data[result.value.buildingId] = result.value;
    } else {
      warnings.push(result.reason?.message || "Bilinmeyen hata");
    }
  }

  res.json({
    success: true,
    data,
    ...(warnings.length > 0 && { partial: true, warnings }),
  });
});
