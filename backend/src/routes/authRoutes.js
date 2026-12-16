import express from "express";
import {
  register,
  login,
  refreshToken,
  join,
  logout,
  logoutAllDevices,
  forgotPassword,
  resetPassword,
  sendOtp,
  verifyOtp,
  verifyFirebasePhone,
  completeResidentJoin,
  validateInvite,
  checkIdentifier,
  rejoinWithInvite,
} from "../controllers/authControllers.js";
import {
  authLimiter,
  identifierLimiter,
  inviteAttemptLimiter,
  otpLimiter,
  smsIpLimiter,
  strictLimiter,
} from "../middlewares/rateLimitMiddleware.js";
import { validate, authSchemas } from "../middlewares/validate.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Rate limiting - Brute force koruması (başarısız girişleri sayar)
router.use(authLimiter);

// Auth endpoint'leri
router.post("/register", validate(authSchemas.register), register);
router.post("/login", validate(authSchemas.login), login);
// check-identifier: yalnızca authLimiter (router.use).
// strictLimiter (10/saat/IP) burada olmamalı — sakin her girişte çağırır;
// aynı Wi‑Fi'daki daireler + test denemeleri herkesi 1 saat kilitler.
router.post(
  "/check-identifier",
  identifierLimiter,
  validate(authSchemas.checkIdentifier),
  checkIdentifier
);
router.post("/refresh", validate(authSchemas.refreshToken), refreshToken);
router.post("/join", inviteAttemptLimiter, validate(authSchemas.join), join);
router.post("/otp/send", smsIpLimiter, otpLimiter, validate(authSchemas.otpSend), sendOtp);
router.post("/otp/verify", otpLimiter, validate(authSchemas.otpVerify), verifyOtp);
router.post(
  "/firebase-phone",
  otpLimiter,
  validate(authSchemas.firebasePhone),
  verifyFirebasePhone
);
router.post(
  "/otp/complete-resident-join",
  inviteAttemptLimiter,
  otpLimiter,
  validate(authSchemas.completeResidentJoin),
  completeResidentJoin
);
router.post("/invite/validate", inviteAttemptLimiter, strictLimiter, validate(authSchemas.inviteValidate), validateInvite);
router.post(
  "/rejoin",
  authMiddleware,
  inviteAttemptLimiter,
  strictLimiter,
  validate(authSchemas.rejoin),
  rejoinWithInvite
);
router.post("/forgot-password", strictLimiter, validate(authSchemas.forgotPassword), forgotPassword);
router.post("/reset-password", strictLimiter, validate(authSchemas.resetPassword), resetPassword);
router.post("/logout", authMiddleware, logout);
router.post("/logout-all-devices", authMiddleware, logoutAllDevices);

export default router;
