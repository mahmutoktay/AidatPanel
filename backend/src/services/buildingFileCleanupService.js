import fs from "node:fs/promises";
import path from "node:path";
import { DEKONT_UPLOAD_DIR } from "../config/dekont.js";
import { logger } from "../config/logger.js";
import { deleteDekontFile } from "./dekontStorage/index.js";

export const TICKET_ATTACHMENT_DIR = "uploads/tickets";

/**
 * Bina silinmeden ÖNCE çağrılır: DB kayıtları gidince dosya yolları kaybolur.
 * @returns {Promise<{ storedPaths: string[], ticketAttachments: string[] }>}
 */
export async function collectBuildingFiles(db, buildingId) {
  const [dekonts, expenses, tickets] = await Promise.all([
    db.dekont.findMany({ where: { buildingId }, select: { storedPath: true } }),
    db.expense.findMany({ where: { buildingId }, select: { storedPaths: true } }),
    db.ticket.findMany({
      where: { apartment: { buildingId }, attachmentPath: { not: null } },
      select: { attachmentPath: true },
    }),
  ]);

  const storedPaths = new Set();
  for (const d of dekonts) if (d.storedPath) storedPaths.add(d.storedPath);
  for (const e of expenses) {
    if (Array.isArray(e.storedPaths)) {
      for (const p of e.storedPaths) if (typeof p === "string" && p) storedPaths.add(p);
    }
  }
  const ticketAttachments = tickets.map((t) => t.attachmentPath).filter(Boolean);
  return { storedPaths: [...storedPaths], ticketAttachments };
}

/**
 * Bina silme işlemi commit edildikten SONRA çağrılır. Hata, silmeyi geri almaz;
 * yalnızca loglanır (artık dosya kalabilir, kayıt kalmaz).
 */
export async function removeBuildingFiles(buildingId, { storedPaths, ticketAttachments }) {
  let failed = 0;
  for (const p of storedPaths) {
    await deleteDekontFile(p).catch((err) => {
      failed += 1;
      logger.warn({ type: "building_file_cleanup_failed", err: err?.message });
    });
  }
  for (const name of ticketAttachments) {
    await fs
      .unlink(path.join(TICKET_ATTACHMENT_DIR, path.basename(name)))
      .catch((err) => {
        if (err.code === "ENOENT") return;
        failed += 1;
        logger.warn({ type: "building_file_cleanup_failed", err: err?.message });
      });
  }
  // Boş kalan Binalar/{buildingId} klasörünü temizle (dosyalar silindiyse boştur).
  const safeId = path.basename(String(buildingId ?? ""));
  if (safeId && safeId !== "." && safeId !== "..") {
    const dir = path.join(DEKONT_UPLOAD_DIR, "Binalar", safeId);
    await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
  return { failed };
}
