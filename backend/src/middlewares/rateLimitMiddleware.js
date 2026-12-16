import rateLimit from "express-rate-limit";
import { isE2E as isE2EEnabled } from "../config/e2e.js";
import { authRouteKey } from "../utils/authRateLimitKey.js";
import {
  API_WINDOW_MS,
  API_MAX_REQUESTS,
  AUTH_WINDOW_MS,
  AUTH_MAX_REQUESTS,
  DEKONT_UPLOAD_WINDOW_MS,
  DEKONT_UPLOAD_MAX_REQUESTS,
  STRICT_WINDOW_MS,
  STRICT_MAX_REQUESTS,
  OTP_WINDOW_MS,
  OTP_MAX_REQUESTS,
  SMS_IP_WINDOW_MS,
  SMS_IP_MAX_REQUESTS,
  IDENTIFIER_WINDOW_MS,
  IDENTIFIER_MAX_REQUESTS,
  INVITE_ATTEMPT_WINDOW_MS,
  INVITE_ATTEMPT_MAX_REQUESTS,
} from "../constants/limiterConstants.js";

const isProduction = process.env.NODE_ENV === "production";
const isE2E = isE2EEnabled();

/// Kullanıcı bazlı rate limit key: authenticated ise userId, yoksa IP.
/// Böylece aynı WiFi'daki birden çok kullanıcı birbirini etkilemez.
function userOrIpKey(req) {
  return req.user?.id || req.ip;
}

const apiMaxRequests =
  Number(process.env.API_RATE_LIMIT_MAX) ||
  (isE2E ? 0 : isProduction ? API_MAX_REQUESTS : 5000);

/**
 * Genel API rate limiter
 * Production: 15 dk / 600 istek (kullanıcı bazlı).
 * 600 istek = sayfa başına ~4 istekten, 15dk'da ~150 sayfa görüntüleme.
 * Development / E2E: yüksek limit veya kapalı.
 */
export const apiLimiter = rateLimit({
  windowMs: API_WINDOW_MS,
  max: apiMaxRequests,
  keyGenerator: userOrIpKey,
  skip: () => isE2E || (!isProduction && apiMaxRequests === 0),
  message: {
    success: false,
    message: "Çok fazla istek gönderdiniz. Lütfen 15 dakika sonra tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Auth endpoint'leri için daha agresif rate limiter
 * Brute-force saldırılarına karşı koruma
 */
const authMaxRequests =
  Number(process.env.AUTH_RATE_LIMIT_MAX) ||
  (process.env.NODE_ENV === "production" ? AUTH_MAX_REQUESTS : 50);

export const authLimiter = rateLimit({
  windowMs: AUTH_WINDOW_MS,
  max: authMaxRequests,
  keyGenerator: authRouteKey,
  skip: () => isE2E,
  message: {
    success: false,
    message: "Çok fazla giriş denemesi. Lütfen 15 dakika sonra tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  // Başarılı istekler sayılmaz; smoke testteki kasıtlı 4xx'ler için dev'de limit yüksek
  skipSuccessfulRequests: true,
});

/**
 * Dekont yükleme — kullanıcı başına saatlik limit
 */
const dekontUploadMax = isE2E
  ? 0
  : isProduction
    ? DEKONT_UPLOAD_MAX_REQUESTS
    : Math.max(DEKONT_UPLOAD_MAX_REQUESTS, 200);

export const dekontUploadLimiter = rateLimit({
  windowMs: DEKONT_UPLOAD_WINDOW_MS,
  max: dekontUploadMax,
  skip: () => isE2E || (!isProduction && dekontUploadMax === 0),
  message: {
    success: false,
    message: "Dekont yükleme limitine ulaştınız. Lütfen bir saat sonra tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.user?.id || req.ip,
});

/**
 * OTP gönder/doğrula — telefon başına limit (authRouteKey ile IP paylaşımı yok).
 */
const otpMaxRequests =
  Number(process.env.OTP_RATE_LIMIT_MAX) ||
  (process.env.NODE_ENV === "production" ? OTP_MAX_REQUESTS : 30);

export const otpLimiter = rateLimit({
  windowMs: OTP_WINDOW_MS,
  max: otpMaxRequests,
  keyGenerator: authRouteKey,
  skip: () => isE2E,
  message: {
    success: false,
    message:
      "Çok fazla doğrulama kodu isteği. Lütfen kısa süre bekleyip tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * SMS gönderen uçlar — IP başına saatlik limit. [SEC-08]
 * otpLimiter telefon bazlı olduğu için farklı numaralarla sınırsız SMS
 * tetiklenebiliyordu (SMS maliyeti / toll fraud). İkisi birlikte kullanılır.
 */
const smsIpMaxRequests =
  Number(process.env.SMS_IP_RATE_LIMIT_MAX) ||
  (isProduction ? SMS_IP_MAX_REQUESTS : 100);

export const smsIpLimiter = rateLimit({
  windowMs: SMS_IP_WINDOW_MS,
  max: smsIpMaxRequests,
  skip: () => isE2E,
  message: {
    success: false,
    message:
      "Bu ağdan çok fazla doğrulama kodu istendi. Lütfen bir saat sonra tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * check-identifier — IP başına, başarılı istekler dahil sayılır. authLimiter yalnızca
 * başarısız istekleri ve numara bazlı anahtarla saydığı için tarama engellenemiyordu. [SEC-04]
 */
const identifierMaxRequests =
  Number(process.env.IDENTIFIER_RATE_LIMIT_MAX) ||
  (isProduction ? IDENTIFIER_MAX_REQUESTS : 1000);

export const identifierLimiter = rateLimit({
  windowMs: IDENTIFIER_WINDOW_MS,
  max: identifierMaxRequests,
  skip: () => isE2E,
  message: {
    success: false,
    message: "Çok fazla sorgu yaptınız. Lütfen 15 dakika sonra tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Davet kodu deneme limiti — IP başına, başarılı istekler dahil. Anahtar saldırganın
 * seçtiği e-postaya bağlı olmadığı için kodun kaba kuvvetle tahmini yavaşlar. [SEC-05]
 */
const inviteAttemptMaxRequests =
  Number(process.env.INVITE_ATTEMPT_RATE_LIMIT_MAX) ||
  (isProduction ? INVITE_ATTEMPT_MAX_REQUESTS : 1000);

export const inviteAttemptLimiter = rateLimit({
  windowMs: INVITE_ATTEMPT_WINDOW_MS,
  max: inviteAttemptMaxRequests,
  skip: () => isE2E,
  message: {
    success: false,
    message: "Çok fazla davet kodu denemesi. Lütfen bir saat sonra tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Strict rate limiter — hassas işlemler (şifre sıfırlama, vs.)
 */
export const strictLimiter = rateLimit({
  windowMs: STRICT_WINDOW_MS,
  max: STRICT_MAX_REQUESTS,
  message: {
    success: false,
    message: "Bu işlem için saatlik limit aşıldı. Lütfen daha sonra tekrar deneyin.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
