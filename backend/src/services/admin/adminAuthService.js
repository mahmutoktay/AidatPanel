import bcrypt from "bcryptjs";
import { prisma } from "../../config/db.js";
import { HttpError } from "../../utils/httpError.js";
import {
  ADMIN_REFRESH_TTL_MS,
  generateAdminAccessToken,
  generateAdminChallengeToken,
  generateAdminRefreshToken,
  verifyAdminChallengeToken,
  verifyAdminToken,
} from "../../utils/adminTokens.js";
import {
  decryptSecret,
  encryptSecret,
  generateRecoveryCode,
  normalizeRecoveryCode,
  randomToken,
  sha256,
} from "../../utils/adminCrypto.js";
import { generateTotpSecret, totpUri, verifyTotp } from "../../utils/totp.js";
import {
  ADMIN_ROLE_LABELS,
  isTotpRequired,
  permissionsForRole,
} from "../../constants/adminPermissions.js";
import { writeAdminAuditLog } from "./adminAuditService.js";

export const MAX_FAILED_LOGINS = 5;
export const LOCK_DURATION_MS = 15 * 60 * 1000;
const SESSION_TOUCH_INTERVAL_MS = 5 * 60 * 1000;
const REFRESH_RACE_GRACE_MS = 30 * 1000;
const RECOVERY_CODE_COUNT = 10;
// Var olmayan e-postada da bcrypt süresi harcanır (kullanıcı varlığı zamanlamadan anlaşılmasın).
let dummyHashPromise;
function dummyHash() {
  // Maliyet gerçek hash'lerle (12) aynı olmalı; yoksa süre farkı hesabın varlığını ele verir. [NEW-4]
  dummyHashPromise ??= bcrypt.hash("aidatpanel-dummy-password", 12);
  return dummyHashPromise;
}

// Kilitli hesap da aynı yanıtı alır: ayrı 429 yalnız var olan hesaplarda görüldüğü için hesap varlığını ele veriyordu. [NEW-4]
const INVALID_CREDENTIALS = "E-posta veya şifre hatalı. Art arda 5 hatalı denemede giriş 15 dakika kapanır.";
/** Ara adımda (TOTP) hesap zaten belli; burada kilit açıkça söylenir. */
const LOCKED_MESSAGE =
  "Çok fazla hatalı deneme yapıldı. Hesap güvenliğiniz için girişi 15 dakika sonra tekrar deneyin.";

function assertIpAllowed(ip) {
  const allowlist = process.env.ADMIN_ALLOWED_IPS;
  if (!allowlist || process.env.NODE_ENV !== "production") return;
  const allowed = allowlist.split(",").map((s) => s.trim()).filter(Boolean);
  if (allowed.length === 0) return;
  const normalized = (ip || "").replace("::ffff:", "");
  if (!allowed.includes(normalized)) {
    throw new HttpError(403, "Bu IP adresinden admin paneline erişim izni yok.");
  }
}

export function publicAdmin(admin) {
  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
    roleLabel: ADMIN_ROLE_LABELS[admin.role] ?? admin.role,
    permissions: permissionsForRole(admin.role),
    totpEnabled: Boolean(admin.totpEnabledAt),
    requiresTotpSetup: isTotpRequired(admin.role) && !admin.totpEnabledAt,
    lastLoginAt: admin.lastLoginAt ?? null,
  };
}

function isLocked(admin, now = new Date()) {
  return Boolean(admin.lockedUntil && admin.lockedUntil > now);
}

async function registerFailedAttempt(admin, ipAddress, reason) {
  // Atomik artırma: paralel denemeler sayaçtan kaçmasın. [NEW-5]
  const updated = await prisma.adminUser.update({
    where: { id: admin.id },
    data: { failedLoginCount: { increment: 1 } },
    select: { failedLoginCount: true },
  });
  const count = updated?.failedLoginCount ?? (admin.failedLoginCount ?? 0) + 1;
  const lock = count >= MAX_FAILED_LOGINS;
  if (lock) {
    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { failedLoginCount: 0, lockedUntil: new Date(Date.now() + LOCK_DURATION_MS) },
    });
  }
  await writeAdminAuditLog({
    adminId: admin.id,
    action: lock ? "ADMIN_LOCKED" : "ADMIN_LOGIN_FAILED",
    metadata: { reason },
    ipAddress,
  });
  return lock;
}

/** Yeni oturum açar ve belirteçleri üretir. */
export async function createAdminSession(admin, { ipAddress, userAgent } = {}) {
  const jti = randomToken(24);
  const session = await prisma.adminSession.create({
    data: {
      adminId: admin.id,
      refreshHash: sha256(jti),
      ipAddress: ipAddress ?? null,
      userAgent: userAgent ? String(userAgent).slice(0, 300) : null,
      expiresAt: new Date(Date.now() + ADMIN_REFRESH_TTL_MS),
    },
  });
  return {
    sessionId: session.id,
    accessToken: generateAdminAccessToken(admin, session.id),
    refreshToken: generateAdminRefreshToken(admin, session.id, jti),
  };
}

async function completeLogin(admin, { ipAddress, userAgent, method }) {
  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date(), failedLoginCount: 0, lockedUntil: null },
  });
  const tokens = await createAdminSession(admin, { ipAddress, userAgent });
  await writeAdminAuditLog({
    adminId: admin.id,
    action: "ADMIN_LOGIN",
    targetType: "AdminSession",
    targetId: tokens.sessionId,
    metadata: { method },
    ipAddress,
  });
  return { stage: "done", admin: publicAdmin(admin), ...tokens };
}

/**
 * 1. adım: e-posta + şifre. TOTP etkinse `stage: "totp"` ve ara belirteç döner.
 */
export async function adminLoginService({ email, password, ipAddress, userAgent }) {
  assertIpAllowed(ipAddress);
  const normalizedEmail = String(email ?? "").trim().toLowerCase();
  const admin = await prisma.adminUser.findFirst({
    where: { email: { equals: normalizedEmail, mode: "insensitive" } },
  });

  if (!admin || !admin.isActive) {
    await bcrypt.compare(String(password ?? ""), await dummyHash());
    throw new HttpError(401, INVALID_CREDENTIALS);
  }
  const valid = await bcrypt.compare(String(password ?? ""), admin.passwordHash);
  if (isLocked(admin)) {
    throw new HttpError(401, INVALID_CREDENTIALS);
  }
  if (!valid) {
    await registerFailedAttempt(admin, ipAddress, "password");
    throw new HttpError(401, INVALID_CREDENTIALS);
  }

  if (admin.totpEnabledAt && admin.totpSecret) {
    return { stage: "totp", challengeToken: generateAdminChallengeToken(admin) };
  }
  return completeLogin(admin, { ipAddress, userAgent, method: "password" });
}

/** 2. adım: kimlik doğrulayıcı kodu veya kurtarma kodu. */
export async function adminLoginTotpService({ challengeToken, code, recoveryCode, ipAddress, userAgent }) {
  let decoded;
  try {
    decoded = verifyAdminChallengeToken(challengeToken);
  } catch {
    throw new HttpError(401, "Doğrulama süresi doldu. Lütfen e-posta ve şifrenizle yeniden giriş yapın.");
  }
  const admin = await prisma.adminUser.findFirst({ where: { id: decoded.id, isActive: true } });
  if (!admin || !admin.totpEnabledAt || !admin.totpSecret) {
    throw new HttpError(401, "Doğrulama yapılamadı. Lütfen yeniden giriş yapın.");
  }
  if (isLocked(admin)) throw new HttpError(429, LOCKED_MESSAGE);

  if (recoveryCode) {
    const hash = sha256(normalizeRecoveryCode(recoveryCode));
    if (!admin.totpRecoveryCodes.includes(hash)) {
      const locked = await registerFailedAttempt(admin, ipAddress, "recovery_code");
      throw new HttpError(locked ? 429 : 401, locked ? LOCKED_MESSAGE : "Kurtarma kodu geçersiz veya daha önce kullanılmış.");
    }
    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { totpRecoveryCodes: admin.totpRecoveryCodes.filter((h) => h !== hash) },
    });
    return completeLogin(admin, { ipAddress, userAgent, method: "recovery_code" });
  }

  const secret = decryptSecret(admin.totpSecret);
  const counter = verifyTotp(secret, code);
  // Aynı kod (±1 adım penceresinde ~90 sn) ikinci kez kabul edilmez. [NEW-5]
  if (counter !== null && counter <= (lastTotpCounter.get(admin.id) ?? -1)) {
    throw new HttpError(401, "Bu kod az önce kullanıldı. Uygulamada yeni kodun çıkmasını bekleyip onu girin.");
  }
  if (counter === null) {
    const locked = await registerFailedAttempt(admin, ipAddress, "totp");
    throw new HttpError(
      locked ? 429 : 401,
      locked ? LOCKED_MESSAGE : "Doğrulama kodu hatalı. Uygulamadaki güncel 6 haneli kodu girin."
    );
  }
  rememberTotpCounter(admin.id, counter);
  return completeLogin(admin, { ipAddress, userAgent, method: "totp" });
}

/**
 * Son kabul edilen TOTP sayacı (tekrar kullanım koruması). Bellekte tutulur: API tek süreç (PM2 fork) çalışır;
 * yeniden başlatmada sıfırlanması en fazla ~90 sn'lik bir pencere açar. Kalıcı alan şema değişikliği ister.
 */
const lastTotpCounter = new Map();
export function rememberTotpCounter(adminId, counter) {
  if (lastTotpCounter.size > 1000) lastTotpCounter.clear();
  lastTotpCounter.set(adminId, Math.max(counter, lastTotpCounter.get(adminId) ?? -1));
}

/** Refresh rotasyonu: her kullanımda yeni jti; eski jti tekrar gelirse oturum iptal edilir. */
export async function adminRefreshService(refreshToken, { ipAddress, userAgent } = {}) {
  let decoded;
  try {
    decoded = verifyAdminToken(refreshToken);
  } catch {
    throw new HttpError(401, "Oturum süresi doldu. Lütfen tekrar giriş yapın.");
  }
  if (decoded.type !== "admin_refresh" || !decoded.sid || !decoded.jti) {
    throw new HttpError(401, "Oturum süresi doldu. Lütfen tekrar giriş yapın.");
  }

  const session = await prisma.adminSession.findFirst({
    where: { id: decoded.sid, adminId: decoded.id },
    include: { admin: true },
  });
  const now = new Date();
  if (!session || session.revokedAt || session.expiresAt <= now || !session.admin?.isActive) {
    throw new HttpError(401, "Oturum sonlandırılmış. Lütfen tekrar giriş yapın.");
  }
  if (session.refreshHash !== sha256(decoded.jti)) {
    // İki sekme aynı anda yenilediyse eski belirteç birkaç saniye içinde tekrar gelir: bu saldırı değil,
    // oturum kapatılmaz; panel isteği yeni çerezlerle tekrarlar. [NEW-3]
    if (now - session.lastUsedAt < REFRESH_RACE_GRACE_MS) {
      throw new HttpError(409, "Oturum başka bir sekmede yenilendi. Sayfayı yenileyin.");
    }
    await prisma.adminSession.update({ where: { id: session.id }, data: { revokedAt: now } });
    await writeAdminAuditLog({
      adminId: session.adminId,
      action: "ADMIN_SESSION_REUSE_DETECTED",
      targetType: "AdminSession",
      targetId: session.id,
      ipAddress,
    });
    throw new HttpError(401, "Oturum güvenlik nedeniyle sonlandırıldı. Lütfen tekrar giriş yapın.");
  }

  const jti = randomToken(24);
  // Karşılaştır-ve-değiştir: aynı anda gelen ikinci yenileme eski özeti bulamaz. [NEW-3]
  const rotated = await prisma.adminSession.updateMany({
    where: { id: session.id, refreshHash: session.refreshHash, revokedAt: null },
    data: {
      refreshHash: sha256(jti),
      lastUsedAt: now,
      ipAddress: ipAddress ?? session.ipAddress,
      userAgent: userAgent ? String(userAgent).slice(0, 300) : session.userAgent,
    },
  });
  if (rotated.count === 0) {
    throw new HttpError(409, "Oturum başka bir sekmede yenilendi. Sayfayı yenileyin.");
  }

  return {
    accessToken: generateAdminAccessToken(session.admin, session.id),
    refreshToken: generateAdminRefreshToken(session.admin, session.id, jti),
    admin: publicAdmin(session.admin),
  };
}

/**
 * Access token'daki oturumu ve hesabı doğrular (middleware kullanır).
 * @returns {Promise<object|null>} req.admin
 */
export async function resolveAdminSession(decoded) {
  if (!decoded?.sid) return null;
  const now = new Date();
  const session = await prisma.adminSession.findFirst({
    where: { id: decoded.sid, adminId: decoded.id, revokedAt: null, expiresAt: { gt: now } },
    include: {
      admin: {
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          totpEnabledAt: true,
          lastLoginAt: true,
        },
      },
    },
  });
  if (!session || !session.admin?.isActive) return null;

  if (now - session.lastUsedAt > SESSION_TOUCH_INTERVAL_MS) {
    prisma.adminSession
      .update({ where: { id: session.id }, data: { lastUsedAt: now } })
      .catch(() => {});
  }
  return { ...publicAdmin(session.admin), sessionId: session.id };
}

export async function getAdminProfileService(adminId) {
  const admin = await prisma.adminUser.findFirst({
    where: { id: adminId, isActive: true },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      lastLoginAt: true,
      totpEnabledAt: true,
      totpRecoveryCodes: true,
      passwordChangedAt: true,
      createdAt: true,
    },
  });
  if (!admin) {
    throw new HttpError(401, "Admin hesabı bulunamadı veya devre dışı.");
  }
  return {
    ...publicAdmin(admin),
    recoveryCodesLeft: admin.totpRecoveryCodes.length,
    passwordChangedAt: admin.passwordChangedAt,
    createdAt: admin.createdAt,
  };
}

export async function revokeAllAdminSessions(adminId, { exceptSessionId } = {}) {
  const where = { adminId, revokedAt: null };
  if (exceptSessionId) where.id = { not: exceptSessionId };
  const res = await prisma.adminSession.updateMany({ where, data: { revokedAt: new Date() } });
  return res.count;
}

export async function adminLogoutService(adminId, sessionId, ipAddress) {
  if (sessionId) {
    await prisma.adminSession.updateMany({
      where: { id: sessionId, adminId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
  await writeAdminAuditLog({ adminId, action: "ADMIN_LOGOUT", ipAddress });
}

export async function changeAdminPasswordService(adminId, sessionId, { currentPassword, newPassword }, ipAddress) {
  const admin = await prisma.adminUser.findFirst({ where: { id: adminId, isActive: true } });
  if (!admin) throw new HttpError(401, "Admin hesabı bulunamadı veya devre dışı.");
  const valid = await bcrypt.compare(String(currentPassword ?? ""), admin.passwordHash);
  if (!valid) throw new HttpError(400, "Mevcut şifreniz hatalı.");
  if (await bcrypt.compare(String(newPassword), admin.passwordHash)) {
    throw new HttpError(400, "Yeni şifre mevcut şifrenizle aynı olamaz.");
  }
  const passwordHash = await bcrypt.hash(String(newPassword), 12);
  await prisma.adminUser.update({
    where: { id: adminId },
    data: { passwordHash, passwordChangedAt: new Date() },
  });
  const revoked = await revokeAllAdminSessions(adminId, { exceptSessionId: sessionId });
  await writeAdminAuditLog({
    adminId,
    action: "ADMIN_PASSWORD_CHANGED",
    metadata: { revokedSessions: revoked },
    ipAddress,
  });
  return { revokedSessions: revoked };
}

/** TOTP kurulumu başlatır: anahtar şifreli kaydedilir ama etkinleşmez. */
export async function startTotpSetupService(adminId) {
  const admin = await prisma.adminUser.findFirst({ where: { id: adminId, isActive: true } });
  if (!admin) throw new HttpError(401, "Admin hesabı bulunamadı veya devre dışı.");
  if (admin.totpEnabledAt) {
    throw new HttpError(409, "İki adımlı doğrulama zaten açık. Yeniden kurmak için önce kapatın.");
  }
  const secret = generateTotpSecret();
  await prisma.adminUser.update({ where: { id: adminId }, data: { totpSecret: encryptSecret(secret) } });
  return { secret, otpauthUri: totpUri({ secret, account: admin.email }) };
}

function newRecoveryCodes() {
  const plain = Array.from({ length: RECOVERY_CODE_COUNT }, generateRecoveryCode);
  return { plain, hashes: plain.map((c) => sha256(normalizeRecoveryCode(c))) };
}

export async function enableTotpService(adminId, code, ipAddress) {
  const admin = await prisma.adminUser.findFirst({ where: { id: adminId, isActive: true } });
  if (!admin) throw new HttpError(401, "Admin hesabı bulunamadı veya devre dışı.");
  if (admin.totpEnabledAt) throw new HttpError(409, "İki adımlı doğrulama zaten açık.");
  if (!admin.totpSecret) throw new HttpError(400, "Önce kurulumu başlatın ve QR kodunu okutun.");
  if (verifyTotp(decryptSecret(admin.totpSecret), code) === null) {
    throw new HttpError(400, "Kod doğrulanamadı. Telefonunuzun saatinin doğru olduğundan emin olup güncel kodu girin.");
  }
  const { plain, hashes } = newRecoveryCodes();
  await prisma.adminUser.update({
    where: { id: adminId },
    data: { totpEnabledAt: new Date(), totpRecoveryCodes: hashes },
  });
  await writeAdminAuditLog({ adminId, action: "ADMIN_TOTP_ENABLED", ipAddress });
  return { recoveryCodes: plain };
}

export async function regenerateRecoveryCodesService(adminId, code, ipAddress) {
  const admin = await prisma.adminUser.findFirst({ where: { id: adminId, isActive: true } });
  if (!admin?.totpEnabledAt || !admin.totpSecret) {
    throw new HttpError(400, "İki adımlı doğrulama açık değil.");
  }
  if (verifyTotp(decryptSecret(admin.totpSecret), code) === null) {
    throw new HttpError(400, "Doğrulama kodu hatalı.");
  }
  const { plain, hashes } = newRecoveryCodes();
  await prisma.adminUser.update({ where: { id: adminId }, data: { totpRecoveryCodes: hashes } });
  await writeAdminAuditLog({ adminId, action: "ADMIN_RECOVERY_CODES_REGENERATED", ipAddress });
  return { recoveryCodes: plain };
}

export async function disableTotpService(adminId, { password, code }, ipAddress) {
  const admin = await prisma.adminUser.findFirst({ where: { id: adminId, isActive: true } });
  if (!admin) throw new HttpError(401, "Admin hesabı bulunamadı veya devre dışı.");
  if (isTotpRequired(admin.role)) {
    throw new HttpError(403, "Rolünüz için iki adımlı doğrulama zorunludur, kapatılamaz.");
  }
  if (!admin.totpEnabledAt || !admin.totpSecret) throw new HttpError(400, "İki adımlı doğrulama zaten kapalı.");
  if (!(await bcrypt.compare(String(password ?? ""), admin.passwordHash))) {
    throw new HttpError(400, "Şifreniz hatalı.");
  }
  if (verifyTotp(decryptSecret(admin.totpSecret), code) === null) {
    throw new HttpError(400, "Doğrulama kodu hatalı.");
  }
  await prisma.adminUser.update({
    where: { id: adminId },
    data: { totpEnabledAt: null, totpSecret: null, totpRecoveryCodes: [] },
  });
  await writeAdminAuditLog({ adminId, action: "ADMIN_TOTP_DISABLED", ipAddress });
}

export async function listAdminSessionsService(adminId, currentSessionId) {
  const sessions = await prisma.adminSession.findMany({
    where: { adminId, revokedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { lastUsedAt: "desc" },
    select: { id: true, userAgent: true, ipAddress: true, createdAt: true, lastUsedAt: true, expiresAt: true },
  });
  return sessions.map((s) => ({ ...s, current: s.id === currentSessionId }));
}

export async function revokeAdminSessionService(adminId, sessionId, ipAddress) {
  const res = await prisma.adminSession.updateMany({
    where: { id: sessionId, adminId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
  if (res.count === 0) throw new HttpError(404, "Oturum bulunamadı veya zaten kapatılmış.");
  await writeAdminAuditLog({
    adminId,
    action: "ADMIN_SESSION_REVOKED",
    targetType: "AdminSession",
    targetId: sessionId,
    ipAddress,
  });
}

export async function revokeOtherAdminSessionsService(adminId, currentSessionId, ipAddress) {
  const count = await revokeAllAdminSessions(adminId, { exceptSessionId: currentSessionId });
  await writeAdminAuditLog({
    adminId,
    action: "ADMIN_SESSIONS_REVOKED",
    metadata: { count },
    ipAddress,
  });
  return { revoked: count };
}
