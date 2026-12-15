/**
 * E2E bayrağı (AIDATPANEL_E2E=1) yalnızca geliştirme/test ortamında geçerlidir.
 * Üretimde yanlışlıkla açık kalsa bile rate limit kapanmaz, dev rotaları ve
 * sıfırlama kodu günlüğü etkinleşmez [SEC-21].
 */
export function isE2E() {
  return process.env.AIDATPANEL_E2E === "1" && process.env.NODE_ENV !== "production";
}

/** Üretimde E2E bayrağı açıksa bir kez uyarı mesajı döndürür, değilse null. */
export function e2eProductionWarning() {
  return process.env.AIDATPANEL_E2E === "1" && process.env.NODE_ENV === "production"
    ? "AIDATPANEL_E2E=1 üretimde tanımlı; yok sayılıyor. .env'den kaldırın."
    : null;
}
