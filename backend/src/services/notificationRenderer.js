import { NOTIFICATION_CATALOG } from "../constants/notificationCatalog.js";
import { HttpError } from "../utils/httpError.js";
import { logger } from "../config/logger.js";

const SUPPORTED_LANGUAGES = new Set(["tr", "en"]);

export function normalizeNotificationLanguage(language) {
  const normalized = String(language ?? "tr").trim().toLowerCase();
  return SUPPORTED_LANGUAGES.has(normalized) ? normalized : "tr";
}

export function assertNotificationCode(code) {
  if (!code || !NOTIFICATION_CATALOG[code]) {
    logger.error({ type: "notification_unknown_code", code: code ?? null });
    throw new HttpError(500, "Bildirim hazırlanamadı. Biraz sonra tekrar deneyin.");
  }
}

export function renderNotification(code, params = {}, language = "tr") {
  assertNotificationCode(code);
  const locale = normalizeNotificationLanguage(language);
  const template = NOTIFICATION_CATALOG[code][locale] ?? NOTIFICATION_CATALOG[code].tr;
  return {
    title: template.title(params),
    body: template.body(params),
  };
}
