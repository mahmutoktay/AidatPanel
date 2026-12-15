/**
 * TOTP (RFC 6238) ve Base32 (RFC 4648) — harici bağımlılık olmadan, node:crypto ile.
 * Varsayılanlar Google Authenticator / Microsoft Authenticator ile uyumludur: SHA-1, 6 hane, 30 sn.
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function base32Encode(buffer) {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buffer) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31];
  return out;
}

export function base32Decode(input) {
  const clean = String(input).toUpperCase().replace(/[\s=-]/g, "");
  let bits = 0;
  let value = 0;
  const bytes = [];
  for (const ch of clean) {
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) throw new Error("Geçersiz base32 karakteri.");
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

/** 160 bit rastgele anahtar, base32. */
export function generateTotpSecret() {
  return base32Encode(randomBytes(20));
}

/**
 * HOTP değeri (RFC 4226).
 * @param {Buffer} key
 * @param {number} counter
 * @param {{ digits?: number, algorithm?: string }} [opts]
 */
export function hotp(key, counter, { digits = 6, algorithm = "sha1" } = {}) {
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(counter));
  const hmac = createHmac(algorithm, key).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const code =
    ((hmac[offset] & 0x7f) << 24) |
    (hmac[offset + 1] << 16) |
    (hmac[offset + 2] << 8) |
    hmac[offset + 3];
  return String(code % 10 ** digits).padStart(digits, "0");
}

export function totpAt(secretBase32, timeMs, { step = 30, digits = 6, algorithm = "sha1" } = {}) {
  const key = base32Decode(secretBase32);
  return hotp(key, Math.floor(timeMs / 1000 / step), { digits, algorithm });
}

/**
 * Kodu ±window adım toleransla doğrular.
 * @returns {number|null} eşleşen sayaç (tekrar kullanımı engellemek için), yoksa null
 */
export function verifyTotp(secretBase32, token, { timeMs = Date.now(), window = 1, step = 30 } = {}) {
  const normalized = String(token ?? "").replace(/\s/g, "");
  if (!/^\d{6}$/.test(normalized)) return null;
  const key = base32Decode(secretBase32);
  const current = Math.floor(timeMs / 1000 / step);
  for (let i = -window; i <= window; i += 1) {
    const candidate = hotp(key, current + i);
    if (timingSafeEqual(Buffer.from(candidate), Buffer.from(normalized))) {
      return current + i;
    }
  }
  return null;
}

/** Kimlik doğrulayıcı uygulamalar için otpauth:// adresi. */
export function totpUri({ secret, account, issuer = "AidatPanel Admin" }) {
  const label = encodeURIComponent(`${issuer}:${account}`);
  const params = new URLSearchParams({ secret, issuer, algorithm: "SHA1", digits: "6", period: "30" });
  return `otpauth://totp/${label}?${params.toString()}`;
}
