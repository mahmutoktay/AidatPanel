/**
 * Admin ekibi: üye listesi, davet, rol/aktiflik değişikliği, şifre belirleme bağlantısı, 2FA sıfırlama.
 * Tüm işlemler AdminAuditLog'a yazılır. Yetki: `team.manage` (yalnız Süper Admin).
 */
import bcrypt from "bcryptjs";
import { prisma } from "../../config/db.js";
import { HttpError } from "../../utils/httpError.js";
import { randomToken, sha256 } from "../../utils/adminCrypto.js";
import { ADMIN_ROLE_LABELS } from "../../constants/adminPermissions.js";
import { sendResendEmail } from "../email/resendEmail.js";
import { logger } from "../../config/logger.js";
import { writeAdminAuditLog } from "./adminAuditService.js";
import { createAdminSession, publicAdmin, revokeAllAdminSessions } from "./adminAuthService.js";

export const INVITE_TTL_MS = 72 * 60 * 60 * 1000;

function panelBaseUrl() {
  return (process.env.ADMIN_PANEL_URL || "https://admin.aidatpanel.com").replace(/\/$/, "");
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

export async function listTeamService() {
  const now = new Date();
  const [members, invites, sessionCounts] = await Promise.all([
    prisma.adminUser.findMany({
      orderBy: [{ isActive: "desc" }, { createdAt: "asc" }],
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        totpEnabledAt: true,
        lockedUntil: true,
      },
    }),
    prisma.adminInvite.findMany({
      where: { acceptedAt: null, revokedAt: null, expiresAt: { gt: now } },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        targetAdminId: true,
        expiresAt: true,
        createdAt: true,
        invitedBy: { select: { id: true, name: true } },
      },
    }),
    prisma.adminSession.groupBy({
      by: ["adminId"],
      where: { revokedAt: null, expiresAt: { gt: now } },
      _count: { _all: true },
    }),
  ]);
  const activeSessions = new Map(sessionCounts.map((r) => [r.adminId, r._count._all]));
  return {
    members: members.map((m) => ({
      ...m,
      roleLabel: ADMIN_ROLE_LABELS[m.role] ?? m.role,
      totpEnabled: Boolean(m.totpEnabledAt),
      locked: Boolean(m.lockedUntil && m.lockedUntil > now),
      activeSessions: activeSessions.get(m.id) ?? 0,
    })),
    invites: invites.map((i) => ({
      ...i,
      roleLabel: ADMIN_ROLE_LABELS[i.role] ?? i.role,
      kind: i.targetAdminId ? "password_reset" : "invite",
    })),
  };
}

async function issueInvite({ inviterId, email, name, role, targetAdminId, ipAddress }) {
  const token = randomToken(32);
  const invite = await prisma.adminInvite.create({
    data: {
      email,
      name: name ?? null,
      role,
      tokenHash: sha256(token),
      invitedById: inviterId,
      targetAdminId: targetAdminId ?? null,
      expiresAt: new Date(Date.now() + INVITE_TTL_MS),
    },
  });
  const link = `${panelBaseUrl()}/auth/invite/${token}`;
  const isReset = Boolean(targetAdminId);

  let emailSent = false;
  try {
    const result = await sendResendEmail({
      to: email,
      subject: isReset ? "AidatPanel Admin — şifre belirleme bağlantınız" : "AidatPanel Admin ekibine davet edildiniz",
      html: `
        <p>Merhaba${name ? ` ${escapeHtml(name)}` : ""},</p>
        <p>${
          isReset
            ? "AidatPanel yönetim paneli hesabınız için yeni şifre belirleme bağlantısı oluşturuldu."
            : `AidatPanel yönetim paneline <strong>${escapeHtml(ADMIN_ROLE_LABELS[role] ?? role)}</strong> rolüyle davet edildiniz.`
        }</p>
        <p><a href="${link}">Hesabınızı hazırlamak için tıklayın</a></p>
        <p>Bağlantı 72 saat geçerlidir ve yalnızca bir kez kullanılabilir. Bu isteği siz beklemiyorsanız e-postayı yok sayın.</p>`,
    });
    emailSent = Boolean(result?.ok);
  } catch (err) {
    logger.warn({ type: "admin_invite_email_failed", err: err?.message });
  }

  await writeAdminAuditLog({
    adminId: inviterId,
    action: isReset ? "ADMIN_PASSWORD_LINK_CREATED" : "ADMIN_INVITE_CREATED",
    targetType: isReset ? "AdminUser" : "AdminInvite",
    targetId: isReset ? targetAdminId : invite.id,
    metadata: { role, emailSent },
    ipAddress,
  });
  return { id: invite.id, link, expiresAt: invite.expiresAt, emailSent };
}

export async function createInviteService(inviterId, { email, name, role }, ipAddress) {
  const normalized = String(email).trim().toLowerCase();
  const existing = await prisma.adminUser.findFirst({
    where: { email: { equals: normalized, mode: "insensitive" } },
    select: { id: true },
  });
  if (existing) {
    throw new HttpError(409, "Bu e-posta adresiyle kayıtlı bir ekip üyesi zaten var.");
  }
  await prisma.adminInvite.updateMany({
    where: { email: normalized, acceptedAt: null, revokedAt: null, targetAdminId: null },
    data: { revokedAt: new Date() },
  });
  return issueInvite({ inviterId, email: normalized, name, role, ipAddress });
}

export async function revokeInviteService(adminId, inviteId, ipAddress) {
  const res = await prisma.adminInvite.updateMany({
    where: { id: inviteId, acceptedAt: null, revokedAt: null },
    data: { revokedAt: new Date() },
  });
  if (res.count === 0) throw new HttpError(404, "Davet bulunamadı veya zaten kullanılmış.");
  await writeAdminAuditLog({ adminId, action: "ADMIN_INVITE_REVOKED", targetType: "AdminInvite", targetId: inviteId, ipAddress });
}

/** Davet bağlantısının geçerliliğini kontrol eder (kabul ekranı için). */
export async function getInviteByTokenService(token) {
  const invite = await prisma.adminInvite.findUnique({ where: { tokenHash: sha256(String(token ?? "")) } });
  if (!invite || invite.acceptedAt || invite.revokedAt || invite.expiresAt <= new Date()) {
    throw new HttpError(410, "Bu bağlantı geçersiz, süresi dolmuş ya da daha önce kullanılmış. Yeni bir bağlantı isteyin.");
  }
  return {
    email: invite.email,
    name: invite.name,
    role: invite.role,
    roleLabel: ADMIN_ROLE_LABELS[invite.role] ?? invite.role,
    kind: invite.targetAdminId ? "password_reset" : "invite",
    expiresAt: invite.expiresAt,
  };
}

/** Daveti kabul eder (hesap oluşturur) ya da şifre belirleme bağlantısını kullanır; oturum açar. */
export async function acceptInviteService({ token, name, password, ipAddress, userAgent }) {
  const tokenHash = sha256(String(token ?? ""));
  const passwordHash = await bcrypt.hash(String(password), 12);
  const now = new Date();

  const { admin, isNew } = await prisma.$transaction(async (tx) => {
    const invite = await tx.adminInvite.findUnique({ where: { tokenHash } });
    if (!invite || invite.acceptedAt || invite.revokedAt || invite.expiresAt <= now) {
      throw new HttpError(410, "Bu bağlantı geçersiz, süresi dolmuş ya da daha önce kullanılmış. Yeni bir bağlantı isteyin.");
    }
    const claimed = await tx.adminInvite.updateMany({
      where: { id: invite.id, acceptedAt: null },
      data: { acceptedAt: now },
    });
    if (claimed.count === 0) {
      throw new HttpError(410, "Bu bağlantı daha önce kullanılmış.");
    }

    if (invite.targetAdminId) {
      const target = await tx.adminUser.findFirst({ where: { id: invite.targetAdminId, isActive: true } });
      if (!target) throw new HttpError(410, "Hesap devre dışı bırakılmış. Bir Süper Admin ile görüşün.");
      const updated = await tx.adminUser.update({
        where: { id: target.id },
        data: { passwordHash, passwordChangedAt: now, failedLoginCount: 0, lockedUntil: null },
      });
      return { admin: updated, isNew: false };
    }

    const exists = await tx.adminUser.findFirst({
      where: { email: { equals: invite.email, mode: "insensitive" } },
      select: { id: true },
    });
    if (exists) throw new HttpError(409, "Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı deneyin.");
    const created = await tx.adminUser.create({
      data: {
        email: invite.email,
        name: String(name || invite.name || invite.email.split("@")[0]).trim(),
        role: invite.role,
        passwordHash,
        passwordChangedAt: now,
        invitedById: invite.invitedById,
      },
    });
    return { admin: created, isNew: true };
  });

  if (!isNew) {
    await revokeAllAdminSessions(admin.id);
  }
  await writeAdminAuditLog({
    adminId: admin.id,
    action: isNew ? "ADMIN_INVITE_ACCEPTED" : "ADMIN_PASSWORD_SET_VIA_LINK",
    ipAddress,
  });
  // İki adımlı doğrulaması açık hesapta bağlantı yalnız şifreyi değiştirir; oturum normal giriş + kodla açılır.
  // Aksi hâlde e-postası ele geçen (ya da bağlantıyı üreten) kişi 2FA'yı atlayabiliyordu. [NEW-2]
  if (!isNew && admin.totpEnabledAt) {
    return { admin: publicAdmin(admin), passwordSetOnly: true };
  }
  await prisma.adminUser.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } });
  const tokens = await createAdminSession(admin, { ipAddress, userAgent });
  return { admin: publicAdmin(admin), ...tokens };
}

async function loadMember(memberId) {
  const member = await prisma.adminUser.findUnique({ where: { id: memberId } });
  if (!member) throw new HttpError(404, "Ekip üyesi bulunamadı.");
  return member;
}

async function assertNotLastSuperAdmin(member, { changingRole, deactivating }) {
  if (member.role !== "SUPER_ADMIN" || !member.isActive) return;
  if (!changingRole && !deactivating) return;
  const others = await prisma.adminUser.count({
    where: { role: "SUPER_ADMIN", isActive: true, id: { not: member.id } },
  });
  if (others === 0) {
    throw new HttpError(409, "Sistemde en az bir aktif Süper Admin kalmalı. Önce başka bir üyeyi Süper Admin yapın.");
  }
}

export async function updateMemberService(actorId, memberId, { role, isActive }, ipAddress) {
  const member = await loadMember(memberId);
  const changingRole = role !== undefined && role !== member.role;
  const deactivating = isActive === false && member.isActive;
  if (memberId === actorId && (changingRole || deactivating)) {
    throw new HttpError(400, "Kendi rolünüzü değiştiremez veya hesabınızı kapatamazsınız.");
  }
  await assertNotLastSuperAdmin(member, { changingRole, deactivating });

  const data = {};
  if (changingRole) data.role = role;
  if (isActive !== undefined && isActive !== member.isActive) data.isActive = isActive;
  if (Object.keys(data).length === 0) return { changed: false };

  await prisma.adminUser.update({ where: { id: memberId }, data });
  // Rol veya erişim değişince eski belirteçlerle devam edilemesin.
  const revoked = await revokeAllAdminSessions(memberId);
  await writeAdminAuditLog({
    adminId: actorId,
    action: "ADMIN_MEMBER_UPDATED",
    targetType: "AdminUser",
    targetId: memberId,
    metadata: { from: { role: member.role, isActive: member.isActive }, to: data, revokedSessions: revoked },
    ipAddress,
  });
  return { changed: true, revokedSessions: revoked };
}

export async function createPasswordLinkService(actorId, memberId, ipAddress) {
  const member = await loadMember(memberId);
  if (!member.isActive) throw new HttpError(409, "Devre dışı üyeye bağlantı gönderilemez. Önce hesabı etkinleştirin.");
  await prisma.adminInvite.updateMany({
    where: { targetAdminId: memberId, acceptedAt: null, revokedAt: null },
    data: { revokedAt: new Date() },
  });
  return issueInvite({
    inviterId: actorId,
    email: member.email,
    name: member.name,
    role: member.role,
    targetAdminId: memberId,
    ipAddress,
  });
}

export async function resetMemberTotpService(actorId, memberId, ipAddress) {
  if (memberId === actorId) {
    throw new HttpError(400, "Kendi iki adımlı doğrulamanızı Güvenlik sayfasından yönetin.");
  }
  const member = await loadMember(memberId);
  await prisma.adminUser.update({
    where: { id: memberId },
    data: { totpSecret: null, totpEnabledAt: null, totpRecoveryCodes: [] },
  });
  const revoked = await revokeAllAdminSessions(memberId);
  await writeAdminAuditLog({
    adminId: actorId,
    action: "ADMIN_MEMBER_TOTP_RESET",
    targetType: "AdminUser",
    targetId: member.id,
    metadata: { revokedSessions: revoked },
    ipAddress,
  });
}

export async function unlockMemberService(actorId, memberId, ipAddress) {
  await loadMember(memberId);
  await prisma.adminUser.update({ where: { id: memberId }, data: { lockedUntil: null, failedLoginCount: 0 } });
  await writeAdminAuditLog({ adminId: actorId, action: "ADMIN_MEMBER_UNLOCKED", targetType: "AdminUser", targetId: memberId, ipAddress });
}

export async function revokeMemberSessionsService(actorId, memberId, ipAddress) {
  await loadMember(memberId);
  const revoked = await revokeAllAdminSessions(memberId);
  await writeAdminAuditLog({
    adminId: actorId,
    action: "ADMIN_MEMBER_SESSIONS_REVOKED",
    targetType: "AdminUser",
    targetId: memberId,
    metadata: { count: revoked },
    ipAddress,
  });
  return { revoked };
}
