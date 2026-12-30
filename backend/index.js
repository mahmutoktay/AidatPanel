import { config } from "dotenv";
config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import expressRequestId from "express-request-id";
import fs from "fs";
import { connectDB, disconnectDB, prisma } from "./src/config/db.js";
import { initFirebase } from "./src/config/firebase.js";
import authRouter from "./src/routes/authRoutes.js";
import buildingRoutes from "./src/routes/buildingRoutes.js";
import apartmentRoutes from "./src/routes/apartmentRoutes.js";
import inviteCodeRoutes from "./src/routes/inviteCodeRoutes.js";
import meRoutes from "./src/routes/meRoutes.js";
import notificationRoutes from "./src/routes/notificationRoutes.js";
import ticketRoutes from "./src/routes/ticketRoutes.js";
import apartmentTicketRoutes from "./src/routes/apartmentTicketRoutes.js";
import apartmentTicketRestrictionRoutes from "./src/routes/apartmentTicketRestrictionRoutes.js";
import expenseRoutes from "./src/routes/expenseRoutes.js";
import dekontRoutes from "./src/routes/dekontRoutes.js";
import subscriptionRoutes from "./src/routes/subscriptionRoutes.js";
import siteRoutes from "./src/routes/siteRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import cookieParser from "cookie-parser";
import { apiLimiter } from "./src/middlewares/rateLimitMiddleware.js";
import { errorHandler, notFoundHandler } from "./src/middlewares/errorHandler.js";
import { logger, requestLogger } from "./src/config/logger.js";
import { assertEnv } from "./src/config/env.js";
import { TRUST_PROXY, listenHost } from "./src/config/network.js";
import { e2eProductionWarning } from "./src/config/e2e.js";
import { recoverStuckDekontPipelines } from "./src/services/dekontVerificationService.js";
import { attachWebSocketServer } from "./src/realtime/wsGateway.js";
import { ensureDekontStorageDirs } from "./src/utils/ensureDekontStorage.js";
import {
  startDueAutoGenerateScheduler,
  stopDueAutoGenerateScheduler,
} from "./src/jobs/dueAutoGenerateJob.js";
import {
  startAdminActivityScheduler,
  stopAdminActivityScheduler,
} from "./src/jobs/adminActivityJob.js";
import {
  startTicketRestrictionExpiryJob,
  stopTicketRestrictionExpiryJob,
} from "./src/jobs/ticketRestrictionExpiryJob.js";

const app = express();

// Reverse proxy (nginx) ve admin panel arkasında gerçek istemci IP'si [SEC-12]
app.set("trust proxy", TRUST_PROXY);

const port = process.env.PORT || 4200;

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:4200'];

// GÜVENLİK MIDDLEWARE'LERİ
// Request ID — her isteğe benzersiz ID atar (req.id)
app.use(expressRequestId());

// Helmet - HTTP başlıklarını güvenli hale getirir
app.use(helmet());

// CORS - Flutter'dan gelen isteklere izin ver
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  // PATCH: aidat durumu / due-amount (Faz 1); Flutter web ön uç testi için gerekli
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
// Rate limiting: kişi (geçerli belirteç) veya IP başına. Admin belirteci çerezde geldiği için cookieParser önce.
app.use(cookieParser());
app.use("/api/v1", apiLimiter);

// BODY PARSING MIDDLEWARE'I
app.use(express.json());

// Request logging — development'da pretty print, production'da JSON stdout
app.use(requestLogger);

// ROTALAR — Faz 2A mount sırası (PLAN.md A0): notifications/tickets önce
app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRawUnsafe("SELECT 1");
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  } catch {
    res.status(503).json({ status: "error", timestamp: new Date().toISOString() });
  }
});
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/tickets", ticketRoutes);
app.use("/api/v1/apartments/:apartmentId/tickets", apartmentTicketRoutes);
app.use(
  "/api/v1/apartments/:apartmentId/ticket-restriction",
  apartmentTicketRestrictionRoutes
);
app.use("/api/v1/expenses", expenseRoutes);
app.use("/api/v1/dekonts", dekontRoutes);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/buildings", buildingRoutes);
app.use("/api/v1/sites", siteRoutes);
app.use("/api/v1/buildings/:buildingId/apartments", apartmentRoutes);
app.use("/api/v1/apartments/:apartmentId/invite-code", inviteCodeRoutes);
app.use("/api/v1/me", meRoutes);
app.use("/api/v1/subscription", subscriptionRoutes);
app.use("/api/v1/admin", adminRoutes);

// Avatar ve talep ekleri varsayılan olarak kimlik doğrulamasız statik sunulmaz [SEC-06]:
// GET /api/v1/me/avatars/:filename ve GET /api/v1/tickets/:ticketId/attachment.
// Eski mobil sürümler için geçiş penceresinde LEGACY_PUBLIC_UPLOADS=true ile açılabilir.
if (process.env.LEGACY_PUBLIC_UPLOADS === "true") {
  logger.warn({ type: "legacy_public_uploads_enabled" });
  app.use("/uploads/avatars", express.static("uploads/avatars"));
  app.use("/uploads/tickets", express.static("uploads/tickets"));
}

// 404 Handler - Tanımlanmamış route'lar
app.use(notFoundHandler);

// Global Error Handler - Tüm hataları merkezi olarak yönetir
app.use(errorHandler);

let server;
let realtime;

async function bootstrap() {
  assertEnv();
  await connectDB();

  // Preflight: kritik migration'ların uygulandığını doğrula
  try {
    const cols = await prisma.$queryRawUnsafe(
      `SELECT column_name FROM information_schema.columns WHERE table_name = 'UserSession' AND column_name = 'lastTokenHash'`
    );
    if (cols.length === 0) {
      logger.error("Missing migration: lastTokenHash column not found. Run: npx prisma migrate deploy");
      process.exit(1);
    }
  } catch (e) {
    logger.warn("Migration preflight check skipped (query failed)", { err: e?.message });
  }

  const e2eWarning = e2eProductionWarning();
  if (e2eWarning) logger.warn(e2eWarning);

  initFirebase();
  await ensureDekontStorageDirs();
  await fs.promises.mkdir("uploads/avatars", { recursive: true });
  await fs.promises.mkdir("uploads/tickets", { recursive: true });
  const host = listenHost();
  server = app.listen({ port, host }, (err) => {
    if (err) throw err;
    logger.info("Server started", { port, host: host ?? "*" });
  });
  realtime = attachWebSocketServer(server);
  recoverStuckDekontPipelines().catch((err) =>
    logger.error("Dekont pipeline recovery failed", { error: err?.message })
  );
  startDueAutoGenerateScheduler();
  startAdminActivityScheduler();
  startTicketRestrictionExpiryJob();
}

bootstrap().catch((err) => {
  logger.error("Bootstrap failed", { error: err.message, stack: err.stack });
  process.exit(1);
});

// Yakalanmamış promise — tek istek yüzünden tüm API'yi kapatma (502/502 dalgası önlenir)
process.on("unhandledRejection", (err) => {
  logger.error("Unhandled Rejection", { error: err?.stack || err });
});

// Gerçek senkron çökme — yine de logla; production'da PM2 yeniden başlatır
process.on("uncaughtException", async (err) => {
  logger.error("Uncaught Exception", { error: err?.stack || err });
  try {
    await disconnectDB();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});

// Graceful shutdown: PM2 sends SIGINT, systemd/docker send SIGTERM. [ARC-16]
const SHUTDOWN_TIMEOUT_MS = 10_000;
let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info(`${signal} received, shutting down gracefully`);

  // Hard stop if open connections keep the server alive.
  setTimeout(() => {
    logger.error("Graceful shutdown timed out, forcing exit");
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS).unref();

  stopDueAutoGenerateScheduler();
  stopAdminActivityScheduler();
  stopTicketRestrictionExpiryJob();
  try {
    realtime?.close();
  } catch (_) {
    /* ignore */
  }

  if (server) {
    await new Promise((resolve) => server.close(() => resolve()));
  }
  try {
    await disconnectDB();
  } catch (_) {
    /* ignore */
  }
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
