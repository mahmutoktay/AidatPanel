/**
 * Dekont debug logları — production öncesi izleme.
 * Varsayılan: production'da kapalı, diğer ortamlarda açık. DEKONT_DEBUG=true|false ile zorlanır. [SEC-22]
 */
import { logger } from "../config/logger.js";

const ENABLED = process.env.DEKONT_DEBUG
  ? process.env.DEKONT_DEBUG !== "false"
  : process.env.NODE_ENV !== "production";

export function dekontLog(step, meta = {}) {
  if (!ENABLED) return;
  const payload =
    meta && typeof meta === "object" && !Array.isArray(meta)
      ? meta
      : { detail: meta };
  logger.info({ type: `dekont_${step}`, ...payload });
}

export function dekontLogError(step, err, meta = {}) {
  if (!ENABLED) return;
  logger.error({
    type: `dekont_${step}`,
    ...meta,
    message: err?.message || String(err),
    code: err?.code,
    statusCode: err?.statusCode,
  });
}
