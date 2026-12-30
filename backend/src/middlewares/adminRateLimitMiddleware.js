import rateLimit from "express-rate-limit";
import { verifyAdminChallengeToken } from "../utils/adminTokens.js";

const WINDOW_MS = 15 * 60 * 1000;
const IP_MAX_FAILURES = 30;

/** Yalnız başarısız istekleri sayan 15 dakikalık limit. */
function failureLimiter({ max, keyGenerator, message }) {
  return rateLimit({
    windowMs: WINDOW_MS,
    max,
    keyGenerator,
    message: { success: false, message, data: null },
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true,
  });
}

/** IP + denenen hesap: aynı ağdaki ekip arkadaşının hatalı denemeleri başkasını kilitlemez. [NEW-8] */
function ipAndAccountKey(req) {
  const { email, challengeToken } = req.body ?? {};
  if (typeof email === "string") return `${req.ip}|email:${email.trim().toLowerCase()}`;
  if (typeof challengeToken === "string") {
    try {
      return `${req.ip}|admin:${verifyAdminChallengeToken(challengeToken).id}`;
    } catch {
      return req.ip;
    }
  }
  return req.ip;
}

const LOGIN_MESSAGE = "Çok fazla admin giriş denemesi. 15 dakika sonra tekrar deneyin.";

export const adminAuthLimiter = failureLimiter({
  max: Number(process.env.ADMIN_AUTH_RATE_LIMIT_MAX) || 5,
  keyGenerator: ipAndAccountKey,
  message: LOGIN_MESSAGE,
});

/** Aynı IP'den çok sayıda farklı hesabın denenmesini sınırlar. */
export const adminAuthIpLimiter = failureLimiter({
  max: IP_MAX_FAILURES,
  keyGenerator: (req) => req.ip,
  message: LOGIN_MESSAGE,
});

/** Girişten ayrı sayılır: eskimiş sekmelerin yenileme denemeleri girişi kapatmaz. [SEC-10] */
export const adminRefreshLimiter = failureLimiter({
  max: IP_MAX_FAILURES,
  keyGenerator: (req) => req.ip,
  message: "Çok fazla oturum yenileme denemesi. 15 dakika sonra tekrar deneyin.",
});
