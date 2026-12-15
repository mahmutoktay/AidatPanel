import { autoGenerateAllBuildingDuesService } from "../services/dueBulkService.js";
import { markOverdueDuesService } from "../services/dueOverdueService.js";
import { logger } from "../config/logger.js";
import { recordJobRun, registerJob } from "./jobHealth.js";

const DEFAULT_INTERVAL_MS = 24 * 60 * 60 * 1000;
const STARTUP_DELAY_MS = 30_000;

let timer = null;
let isWorking = false;

export async function runDueMaintenanceJob() {
  if (isWorking) return { generated: { totalCreated: 0, buildingsProcessed: 0 }, overdue: { transitioned: 0, refreshed: 0 } };
  isWorking = true;

  try {
    const generated = await autoGenerateAllBuildingDuesService();
    const overdue = await markOverdueDuesService();

    if (generated.totalCreated > 0) {
      logger.info({
        type: "due_job_generated",
        totalCreated: generated.totalCreated,
        buildingsProcessed: generated.buildingsProcessed,
      });
    }
    if (overdue.transitioned > 0 || overdue.refreshed > 0) {
      logger.info({
        type: "due_job_overdue",
        transitioned: overdue.transitioned,
        refreshed: overdue.refreshed,
      });
    }

    return { generated, overdue };
  } finally {
    isWorking = false;
  }
}

/** @deprecated runDueMaintenanceJob kullanın */
export async function runDueAutoGenerateJob() {
  return runDueMaintenanceJob();
}

/**
 * Günlük otomatik aidat bakımı — `DUE_AUTO_GENERATE_ENABLED=true` ile aktif.
 * 1) Eksik aidatları tamamlar (bulunulan ay → yıl sonu)
 * 2) Vadesi geçen PENDING kayıtları OVERDUE yapar
 */
export function startDueAutoGenerateScheduler() {
  if (process.env.DUE_AUTO_GENERATE_ENABLED !== "true") {
    registerJob("dueMaintenance", { enabled: false });
    return;
  }

  const intervalMs = Math.max(
    60_000,
    Number(process.env.DUE_AUTO_GENERATE_INTERVAL_MS) || DEFAULT_INTERVAL_MS
  );

  const tick = () => {
    runDueMaintenanceJob()
      .then((res) => {
        recordJobRun("dueMaintenance", {
          ok: true,
          details: { created: res?.generated?.totalCreated ?? 0, overdue: res?.overdue?.transitioned ?? 0 },
        });
      })
      .catch((err) => {
        logger.error({ type: "due_job_error", err: err?.stack || err?.message });
        recordJobRun("dueMaintenance", { ok: false, error: err?.message });
      })
      .finally(() => {
        timer = setTimeout(tick, intervalMs);
      });
  };

  registerJob("dueMaintenance", { enabled: true, intervalMs });
  timer = setTimeout(tick, STARTUP_DELAY_MS);

  logger.info({
    type: "due_job_started",
    intervalMin: Math.round(intervalMs / 60_000),
  });
}

export function stopDueAutoGenerateScheduler() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
}
