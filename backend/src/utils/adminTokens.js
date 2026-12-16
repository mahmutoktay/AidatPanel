/**
 * Admin JWT — mobil JWT ile paylaşılmaz.
 */
import jwt from "jsonwebtoken";

const ADMIN_ACCESS_EXPIRES = process.env.ADMIN_JWT_EXPIRES_IN || "15m";
const ADMIN_REFRESH_EXPIRES = process.env.ADMIN_REFRESH_EXPIRES_IN || "8h";

/**
 * Admin JWT secret'ı. Üretimde ADMIN_JWT_SECRET zorunludur (JWT_SECRET'a geri düşülmez) [SEC-16].
 */
export function getAdminSecret() {
  const secret =
    process.env.NODE_ENV === "production"
      ? process.env.ADMIN_JWT_SECRET
      : process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_JWT_SECRET en az 32 karakter olmalıdır.");
  }
  return secret;
}

export const ADMIN_REFRESH_TTL_MS = parseDurationMs(ADMIN_REFRESH_EXPIRES, 8 * 60 * 60 * 1000);
export const ADMIN_ACCESS_TTL_MS = parseDurationMs(ADMIN_ACCESS_EXPIRES, 15 * 60 * 1000);

/** "15m", "8h", "7d", "3600" (sn) → ms */
export function parseDurationMs(value, fallback) {
  const m = /^(\d+)\s*([smhd]?)$/.exec(String(value ?? "").trim());
  if (!m) return fallback;
  const n = Number(m[1]);
  const unit = { "": 1000, s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[m[2]];
  return n * unit;
}

/** @param {{ id: string, role: string }} admin @param {string} [sessionId] */
export function generateAdminAccessToken(admin, sessionId) {
  const payload = { id: admin.id, role: admin.role, type: "admin" };
  if (sessionId) payload.sid = sessionId;
  return jwt.sign(payload, getAdminSecret(), { expiresIn: ADMIN_ACCESS_EXPIRES });
}

/**
 * @param {{ id: string }} admin
 * @param {string} [sessionId]
 * @param {string} [jti] oturumdaki refreshHash ile eşleşen tek kullanımlık kimlik
 */
export function generateAdminRefreshToken(admin, sessionId, jti) {
  const payload = { id: admin.id, type: "admin_refresh" };
  if (sessionId) payload.sid = sessionId;
  if (jti) payload.jti = jti;
  return jwt.sign(payload, getAdminSecret(), { expiresIn: ADMIN_REFRESH_EXPIRES });
}

/** Şifre doğrulandıktan sonra, TOTP adımı için 5 dakikalık ara belirteç. */
export function generateAdminChallengeToken(admin) {
  return jwt.sign({ id: admin.id, type: "admin_challenge" }, getAdminSecret(), { expiresIn: "5m" });
}

export function verifyAdminChallengeToken(token) {
  const decoded = jwt.verify(token, getAdminSecret());
  if (decoded.type !== "admin_challenge") throw new Error("Geçersiz doğrulama adımı.");
  return decoded;
}

export function verifyAdminToken(token) {
  const decoded = jwt.verify(token, getAdminSecret());
  if (decoded.type !== "admin" && decoded.type !== "admin_refresh") {
    throw new Error("Geçersiz admin token.");
  }
  return decoded;
}
