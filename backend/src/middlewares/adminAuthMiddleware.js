import jwt from "jsonwebtoken";
import { getAdminSecret } from "../utils/adminTokens.js";
import { resolveAdminSession } from "../services/admin/adminAuthService.js";
import { PERMISSIONS, hasPermission } from "../constants/adminPermissions.js";
import { maskEmail, maskPhone } from "../utils/piiMasking.js";

function extractAdminToken(req) {
  if (req.headers.authorization?.startsWith("Bearer ")) {
    return req.headers.authorization.split(" ")[1];
  }
  if (req.cookies?.admin_token) {
    return req.cookies.admin_token;
  }
  return null;
}

function deny(res, status, message) {
  return res.status(status).json({ success: false, message, data: null });
}

/** ADMIN_ALLOWED_IPS doluysa (yalnız üretim) giriş, davet ve yenileme dahil tüm admin uçlarını listeyle sınırlar. [NEW-8] */
export const adminIpAllowlist = (req, res, next) => {
  if (process.env.NODE_ENV !== "production") return next();
  const allowed = (process.env.ADMIN_ALLOWED_IPS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (allowed.length === 0 || allowed.includes((req.ip ?? "").replace("::ffff:", ""))) return next();
  return deny(res, 403, "Bu IP adresinden admin paneline erişim izni yok.");
};

/** İki adımlı doğrulama kurulmadan erişilebilen uçlar (kurulum, profil, çıkış). */
const TOTP_SETUP_ALLOWED = [/^\/auth\//];

export const adminAuthMiddleware = async (req, res, next) => {
  const token = extractAdminToken(req);
  if (!token) {
    return deny(res, 401, "Admin oturumu gerekli. Lütfen giriş yapın.");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, getAdminSecret());
  } catch {
    return deny(res, 401, "Oturumunuzun süresi doldu. Lütfen yeniden giriş yapın.");
  }
  if (decoded.type !== "admin") {
    return deny(res, 401, "Geçersiz admin oturumu. Lütfen yeniden giriş yapın.");
  }

  try {
    const admin = await resolveAdminSession(decoded);
    if (!admin) {
      return deny(res, 401, "Oturumunuz sonlandırılmış. Lütfen yeniden giriş yapın.");
    }
    req.admin = admin;
  } catch (err) {
    return next(err);
  }

  if (req.admin.requiresTotpSetup && !TOTP_SETUP_ALLOWED.some((re) => re.test(req.path))) {
    return deny(res, 403, "Devam etmek için önce iki adımlı doğrulamayı kurmanız gerekiyor.");
  }
  next();
};

/** @param {...string} permissions hepsi gerekli */
export const requirePermission =
  (...permissions) =>
  (req, res, next) => {
    const role = req.admin?.role;
    if (!permissions.every((p) => hasPermission(role, p))) {
      return deny(res, 403, "Bu işlem için yetkiniz yok. Gerekirse bir Süper Admin'den yetki isteyin.");
    }
    next();
  };

export const requireSuperAdmin = (req, res, next) => {
  if (req.admin?.role !== "SUPER_ADMIN") {
    return deny(res, 403, "Bu işlem yalnızca Süper Admin tarafından yapılabilir.");
  }
  next();
};

const PII_KEYS = {
  email: maskEmail,
  phone: maskPhone,
  contact: (v) => (String(v).includes("@") ? maskEmail(v) : maskPhone(v)),
  iban: (v) => (v ? `${String(v).slice(0, 4)} **** **** ${String(v).slice(-4)}` : v),
  senderIban: (v) => (v ? `${String(v).slice(0, 4)} **** ${String(v).slice(-4)}` : v),
};

export function maskPiiDeep(value, depth = 0) {
  if (depth > 12 || value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.map((v) => maskPiiDeep(v, depth + 1));
  if (value instanceof Date || typeof value !== "object") return value;
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (PII_KEYS[k] && typeof v === "string" && v) out[k] = PII_KEYS[k](v);
    else out[k] = maskPiiDeep(v, depth + 1);
  }
  return out;
}

/**
 * `customers.pii` izni olmayan rollerde (Salt okunur) yanıttaki e-posta, telefon ve IBAN alanlarını maskeler.
 * Admin'in kendi profil/ekip uçları (/auth, /team) etkilenmez.
 */
export const maskPiiForRestrictedRoles = (req, res, next) => {
  if (hasPermission(req.admin?.role, PERMISSIONS.CUSTOMERS_PII) || /^\/(auth|team)(\/|$)/.test(req.path)) {
    return next();
  }
  const original = res.json.bind(res);
  res.json = (body) => original(body && body.data !== undefined ? { ...body, data: maskPiiDeep(body.data) } : body);
  next();
};
