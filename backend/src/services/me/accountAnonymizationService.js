import fs from "node:fs/promises";
import path from "node:path";
import bcrypt from "bcryptjs";
import { logger } from "../../config/logger.js";
import { getAuth, isFirebaseReady } from "../../config/firebase.js";
import { publishForceLogout } from "../sessionService.js";

const AVATAR_DIR = "uploads/avatars";
const TICKET_ATTACHMENT_DIR = "uploads/tickets";
export const DELETED_USER_NAME = "Silinmiş kullanıcı";

/**
 * KVKK [SEC-07]: kullanıcıyı tek transaction içinde anonimleştirir.
 * Silinmez: aidat/ödeme kayıtlarının bütünlüğü için satırlar kalır, kişisel veri gider.
 *
 * Döner: commit sonrası `finalizeAnonymization` ile temizlenecek dosya ve Firebase bilgisi.
 */
export async function anonymizeUserInTx(tx, user) {
  const userId = user.id;
  const ghostEmail = `deleted.${userId}@closed.aidatpanel.invalid`;
  const random = await bcrypt.hash(`${userId}:${Date.now()}`, 4);

  // Talep ekleri (dosyalar commit sonrası silinir)
  const tickets = await tx.ticket.findMany({
    where: { userId, attachmentPath: { not: null } },
    select: { id: true, attachmentPath: true },
  });
  if (tickets.length > 0) {
    await tx.ticket.updateMany({
      where: { userId, attachmentPath: { not: null } },
      data: { attachmentPath: null },
    });
  }

  // Kullanıcının yüklediği dekontlardaki ham metin / ayrıştırılmış kişisel alanlar
  await tx.dekont.updateMany({
    where: { uploadedById: userId },
    data: { rawText: null, parsedJson: null, verificationJson: null, senderIban: null },
  });

  // Açık borç listesinde gösterilen ad kopyası
  if (user.apartmentId && user.name) {
    await tx.due.updateMany({
      where: { apartmentId: user.apartmentId, residentNameSnapshot: user.name },
      data: { residentNameSnapshot: null },
    });
  }

  await tx.notification.deleteMany({ where: { userId } });
  await tx.passwordResetToken.deleteMany({ where: { userId } });
  const sessions = await tx.userSession.findMany({
    where: { userId },
    select: { id: true },
  });
  await tx.userSession.deleteMany({ where: { userId } });

  await tx.user.update({
    where: { id: userId },
    data: {
      deletedAt: new Date(),
      email: ghostEmail,
      phone: null,
      name: DELETED_USER_NAME,
      passwordHash: random,
      apartmentId: null,
      fcmToken: null,
      profilePicture: null,
      firebaseUid: null,
      refreshTokenVersion: { increment: 1 },
    },
  });

  return {
    avatar: user.profilePicture ?? null,
    ticketAttachments: tickets.map((t) => t.attachmentPath),
    firebaseUid: user.firebaseUid ?? null,
    userId,
    sessionIds: sessions.map((s) => s.id),
  };
}

/**
 * Commit sonrası: diskteki dosyaları ve Firebase kullanıcısını sil. Hatalar loglanır,
 * silme işlemini geri almaz (kayıt anonim; artık dosya/hesap en kötü ihtimalle elle temizlenir).
 */
export async function finalizeAnonymization({
  avatar,
  ticketAttachments,
  firebaseUid,
  userId = null,
  sessionIds = [],
}) {
  const warn = (type, err) => logger.warn({ type, err: err?.message });

  // Açık WebSocket bağlantıları anında düşsün (oturum satırları silindi).
  for (const sid of sessionIds) {
    try {
      publishForceLogout(userId, sid);
    } catch (e) {
      warn("account_delete_force_logout_failed", e);
    }
  }

  if (avatar) {
    await fs
      .unlink(path.join(AVATAR_DIR, path.basename(avatar)))
      .catch((e) => e.code !== "ENOENT" && warn("account_delete_avatar_failed", e));
  }
  for (const name of ticketAttachments) {
    await fs
      .unlink(path.join(TICKET_ATTACHMENT_DIR, path.basename(name)))
      .catch((e) => e.code !== "ENOENT" && warn("account_delete_attachment_failed", e));
  }
  if (firebaseUid && isFirebaseReady()) {
    try {
      await getAuth().deleteUser(firebaseUid);
    } catch (e) {
      if (e?.code !== "auth/user-not-found") warn("account_delete_firebase_failed", e);
    }
  }
}
