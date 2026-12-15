/**
 * Admin hesabı sırları (TOTP anahtarı) için simetrik şifreleme ve tek yönlü özetler.
 * Anahtar: ADMIN_TOTP_ENC_KEY varsa ondan, yoksa ADMIN_JWT_SECRET'tan HKDF ile türetilir.
 * Not: ADMIN_JWT_SECRET değişirse (ve ADMIN_TOTP_ENC_KEY yoksa) kayıtlı TOTP anahtarları çözülemez;
 * bu durumda Süper Admin üyelerin iki adımlı doğrulamasını sıfırlar.
 */
import { createCipheriv, createDecipheriv, createHash, hkdfSync, randomBytes } from "node:crypto";
import { getAdminSecret } from "./adminTokens.js";

function encryptionKey() {
  const base = process.env.ADMIN_TOTP_ENC_KEY?.trim() || getAdminSecret();
  return Buffer.from(hkdfSync("sha256", base, "aidatpanel-admin", "totp-secret-v1", 32));
}

/** @returns {string} v1:iv:tag:cipher (base64url) */
export function encryptSecret(plain) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  const enc = Buffer.concat([cipher.update(String(plain), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return ["v1", iv.toString("base64url"), tag.toString("base64url"), enc.toString("base64url")].join(":");
}

export function decryptSecret(payload) {
  const [version, iv, tag, enc] = String(payload).split(":");
  if (version !== "v1" || !iv || !tag || !enc) throw new Error("Şifreli veri biçimi geçersiz.");
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), Buffer.from(iv, "base64url"));
  decipher.setAuthTag(Buffer.from(tag, "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(enc, "base64url")), decipher.final()]).toString("utf8");
}

export function sha256(value) {
  return createHash("sha256").update(String(value)).digest("hex");
}

/** URL'de taşınabilir rastgele belirteç. */
export function randomToken(bytes = 32) {
  return randomBytes(bytes).toString("base64url");
}

/** Okunaklı kurtarma kodu: XXXXX-XXXXX (karışan karakterler yok). */
export function generateRecoveryCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(10);
  let out = "";
  for (let i = 0; i < 10; i += 1) {
    out += alphabet[bytes[i] % alphabet.length];
    if (i === 4) out += "-";
  }
  return out;
}

export function normalizeRecoveryCode(code) {
  return String(code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}
