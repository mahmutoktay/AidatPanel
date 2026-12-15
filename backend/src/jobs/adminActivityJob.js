import { logger } from "../config/logger.js";
import { aggregateUserActivityDaily } from "../services/admin/adminAnalyticsService.js";
import { recordJobRun, registerJob } from "./jobHealth.js";

const INTERVAL_MS = Number(process.env.ADMIN_ACTIVITY_INTERVAL_MS) || 24 * 60 * 60 * 1000;

let intervalHandle = null;

export function startAdminActivityScheduler() {
  const run = async () => {
    try {
      await aggregateUserActivityDaily();
      logger.info("Admin activity aggregation completed");
      recordJobRun("activityAggregation", { ok: true });
    } catch (err) {
      logger.error({ type: "admin_activity_job_failed", err: err?.message });
      recordJobRun("activityAggregation", { ok: false, error: err?.message });
    }
  };

  registerJob("activityAggregation", { enabled: true, intervalMs: INTERVAL_MS });
  run();
  intervalHandle = setInterval(run, INTERVAL_MS);
  logger.info("Admin activity scheduler started", { intervalMs: INTERVAL_MS });
}

export function stopAdminActivityScheduler() {
  if (intervalHandle) clearInterval(intervalHandle);
  intervalHandle = null;
}
