/**
 * Sır yenileme için saf fonksiyonlar [SEC-26]. Dosya, ağ veya konsol erişimi yok;
 * hata mesajları ve özetler hiçbir zaman değer içermez.
 */
import { randomBytes } from "node:crypto";
import { parse } from "dotenv";

/** `check` çıktısında izlenen anahtarlar. */
export const WATCHED_KEYS = [
  "JWT_SECRET",
  "REFRESH_TOKEN_SECRET",
  "ADMIN_JWT_SECRET",
  "ADMIN_TOTP_ENC_KEY",
  "REVENUECAT_WEBHOOK_SECRET",
  "DATABASE_URL",
  "RESEND_API_KEY",
  "SMS_PROVIDER",
  "TWILIO_ACCOUNT_SID",
  "TWILIO_AUTH_TOKEN",
  "TWILIO_VERIFY_SERVICE_SID",
  "NETGSM_USER",
  "NETGSM_PASS",
  "FIREBASE_SERVICE_ACCOUNT_JSON",
  "FIREBASE_SERVICE_ACCOUNT_PATH",
  "ADMIN_ALLOWED_IPS",
  "AIDATPANEL_E2E",
];

export function newSecret() {
  return randomBytes(48).toString("hex");
}

function formatValue(value) {
  return /^[\w+/=.:@%?&-]*$/.test(value) ? value : `'${value}'`;
}

/**
 * .env metninde yalnız verilen anahtarları değiştirir; eksikleri sona ekler.
 * Sonucu geri okuyup başka hiçbir anahtarın değişmediğini doğrular.
 * @param {string} text
 * @param {Record<string, string>} updates
 */
export function applyEnvUpdates(text, updates) {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  let out = text;
  for (const [key, value] of Object.entries(updates)) {
    const line = `${key}=${formatValue(value)}`;
    const re = new RegExp(`^[ \\t]*(?:export[ \\t]+)?${key}[ \\t]*=[^\\r\\n]*`, "gm");
    if (re.test(out)) {
      out = out.replace(re, () => line);
    } else {
      if (out && !out.endsWith("\n")) out += eol;
      out += line + eol;
    }
  }

  const expected = { ...parse(text), ...updates };
  const actual = parse(out);
  const keys = new Set([...Object.keys(expected), ...Object.keys(actual)]);
  const broken = [...keys].filter((k) => expected[k] !== actual[k]);
  if (broken.length > 0) {
    throw new Error(`.env güvenle güncellenemedi; uyuşmayan anahtarlar: ${broken.join(", ")}`);
  }
  return out;
}

/**
 * @param {Record<string, string>} env mevcut .env
 * @param {number} totpEnrolled iki adımlı doğrulaması açık admin sayısı
 */
export function buildJwtUpdates(env, totpEnrolled) {
  if (!Number.isInteger(totpEnrolled) || totpEnrolled < 0) {
    throw new Error("--totp-enrolled zorunlu (0 veya daha büyük tam sayı).");
  }
  const updates = {
    JWT_SECRET: newSecret(),
    REFRESH_TOKEN_SECRET: newSecret(),
    ADMIN_JWT_SECRET: newSecret(),
  };
  if (!env.ADMIN_TOTP_ENC_KEY?.trim()) {
    // Kayıtlı TOTP anahtarları eski etkin admin sırrından türeyen anahtarla şifreli (utils/adminCrypto.js).
    updates.ADMIN_TOTP_ENC_KEY = totpEnrolled > 0 ? effectiveAdminSecret(env) : newSecret();
  }
  return updates;
}

/** Üretim dışı modda admin sırrı yoksa JWT_SECRET kullanılır (utils/adminTokens.js). */
export function effectiveAdminSecret(env) {
  return env.ADMIN_JWT_SECRET || env.JWT_SECRET;
}

export function replaceDbPassword(url, password) {
  const u = new URL(url);
  u.password = encodeURIComponent(password);
  return u.toString();
}

/** Değer döndürmez: yalnız var/yok, uzunluk ve hangi anahtarla aynı olduğu. */
export function describeEnv(env) {
  return WATCHED_KEYS.map((key, i) => {
    const value = env[key] ?? "";
    const duplicateOf = value ? WATCHED_KEYS.slice(0, i).find((k) => env[k] === value) ?? null : null;
    return { key, set: value !== "", length: value.length, duplicateOf };
  });
}
