/**
 * Admin API rol/izin testleri: gerçek router + gerçek adminAuthMiddleware, sahte controller.
 * Beklenen roller burada elle yazılır; ROLE_PERMISSIONS'tan türetilirse yanlış izin de "doğru" görünür.
 */
import { jest } from "@jest/globals";
import express from "express";
import jwt from "jsonwebtoken";
import request from "supertest";

process.env.JWT_SECRET = "test_mobile_jwt_secret_minimum_32_chars";
process.env.ADMIN_JWT_SECRET = "test_admin_jwt_secret_minimum_32_chars_ok";

/** Oturum satırı; testler rolü ve durumu buradan değiştirir. null = iptal edilmiş veya yok. */
let session;
const called = [];

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: {
    adminSession: { findFirst: async () => session, update: async () => session },
  },
}));

const PII = { email: "ali@ornek.com", phone: "05551234567", iban: "TR120006200000000000000001" };
const controllerNames = Object.keys(await import("../src/controllers/adminController.js"));
jest.unstable_mockModule("../src/controllers/adminController.js", () =>
  Object.fromEntries(
    controllerNames.map((name) => [
      name,
      (req, res) => {
        called.push(name);
        res.json({ success: true, data: { items: [PII] } });
      },
    ])
  )
);

const passThrough = (req, res, next) => next();
const limiterNames = Object.keys(await import("../src/middlewares/rateLimitMiddleware.js"));
jest.unstable_mockModule("../src/middlewares/rateLimitMiddleware.js", () =>
  Object.fromEntries(limiterNames.map((name) => [name, passThrough]))
);
jest.unstable_mockModule("../src/middlewares/validateMiddleware.js", () => ({ validate: () => passThrough }));

const router = (await import("../src/routes/adminRoutes.js")).default;
const { generateAdminAccessToken, generateAdminRefreshToken, generateAdminChallengeToken } = await import(
  "../src/utils/adminTokens.js"
);

const app = express();
app.use(express.json());
app.use(router);

const SUPER = ["SUPER_ADMIN"];
const OPS = ["SUPER_ADMIN", "OPERATIONS"];
const STAFF = ["SUPER_ADMIN", "OPERATIONS", "SUPPORT"];
const ALL = ["SUPER_ADMIN", "OPERATIONS", "SUPPORT", "VIEWER"];

const PUBLIC_ROUTES = [
  "POST /auth/login",
  "POST /auth/login/totp",
  "POST /auth/refresh",
  "GET /auth/invite/:token",
  "POST /auth/invite/accept",
];

/** [uç, controller, izinli roller] */
const PROTECTED_ROUTES = [
  ["POST /auth/logout", "adminLogout", ALL],
  ["GET /auth/me", "adminMe", ALL],
  ["POST /auth/password", "changeAdminPassword", ALL],
  ["POST /auth/totp/setup", "totpSetup", ALL],
  ["POST /auth/totp/enable", "totpEnable", ALL],
  ["POST /auth/totp/disable", "totpDisable", ALL],
  ["POST /auth/totp/recovery-codes", "totpRecoveryCodes", ALL],
  ["GET /auth/sessions", "listMySessions", ALL],
  ["POST /auth/sessions/revoke-others", "revokeMyOtherSessions", ALL],
  ["DELETE /auth/sessions/:id", "revokeMySession", ALL],

  ["GET /team", "listTeam", SUPER],
  ["POST /team/invites", "createInvite", SUPER],
  ["DELETE /team/invites/:id", "revokeInvite", SUPER],
  ["PATCH /team/:id", "updateMember", SUPER],
  ["POST /team/:id/password-link", "memberPasswordLink", SUPER],
  ["POST /team/:id/reset-totp", "memberResetTotp", SUPER],
  ["POST /team/:id/unlock", "memberUnlock", SUPER],
  ["POST /team/:id/revoke-sessions", "memberRevokeSessions", SUPER],

  ["GET /dashboard/overview", "dashboardOverview", ALL],
  ["GET /dashboard/kpis", "dashboardKpis", ALL],
  ["GET /dashboard/alerts", "dashboardAlerts", ALL],
  ["GET /dashboard/insights", "dashboardInsights", ALL],
  ["GET /dashboard/segments", "dashboardSegments", ALL],
  ["GET /system/health", "systemHealth", OPS],
  ["GET /export/:kind", "exportCsv", OPS],

  ["GET /hierarchy/managers", "hierarchyManagers", ALL],
  ["GET /hierarchy/managers/:id", "hierarchyManagerDetail", ALL],
  ["GET /hierarchy/managers/:id/health", "managerHealth", ALL],
  ["GET /hierarchy/buildings/:id", "hierarchyBuildingDetail", ALL],
  ["GET /hierarchy/apartments/:id", "hierarchyApartmentDetail", ALL],

  ["GET /users", "listUsers", ALL],
  ["GET /users/:id", "getUser", ALL],
  ["POST /users/:id/reset-password", "resetUserPassword", STAFF],
  ["POST /users/:id/close-account", "closeUserAccount", SUPER],

  ["GET /subscriptions", "listSubscriptions", ALL],
  ["POST /subscriptions/grant", "grantSubscriptionByContact", STAFF],
  ["POST /subscriptions/:userId/grant", "grantSubscription", STAFF],
  ["GET /promos", "listPromos", ALL],
  ["POST /promos", "createPromo", STAFF],

  ["GET /dekonts/summary", "dekontSummary", ALL],
  ["GET /dekonts", "listDekonts", ALL],
  ["GET /tickets/summary", "ticketSummary", ALL],
  ["GET /tickets", "listTickets", ALL],
  ["GET /residents", "listResidents", ALL],
  ["GET /residents/:id/payment-habits", "paymentHabits", ALL],
  ["GET /analytics/active-users", "activeUsers", ALL],

  ["GET /notifications", "listNotifications", ALL],
  ["PATCH /notifications/:id/read", "readNotification", ALL],
  ["POST /notifications/broadcast", "broadcastNotification", OPS],
  ["POST /notifications/preview", "previewBroadcast", OPS],
  ["GET /audit-logs", "listAuditLogs", STAFF],

  ["POST /backups/create", "createBackup", SUPER],
  ["GET /backups", "listBackups", SUPER],
  ["POST /backups/:id/download-token", "backupDownloadToken", SUPER],
  ["GET /backups/:id/download", "downloadBackup", SUPER],
];

function openSession(role, admin = {}) {
  session = {
    id: "sess-1",
    lastUsedAt: new Date(),
    admin: { id: "admin-1", email: "ekip@ornek.com", name: "Ekip", role, isActive: true, totpEnabledAt: new Date(), ...admin },
  };
}

function call(route, token = generateAdminAccessToken({ id: "admin-1", role: "VIEWER" }, "sess-1")) {
  const [method, path] = route.split(" ");
  const req = request(app)[method.toLowerCase()](path.replace(/:\w+/g, "kayit-1"));
  return token ? req.set("Authorization", `Bearer ${token}`) : req;
}

beforeEach(() => {
  called.length = 0;
  openSession("SUPER_ADMIN");
});

test("router'daki her uç bu dosyada tanımlı (yeni uç izinsiz eklenemez)", () => {
  const actual = router.stack
    .filter((l) => l.route)
    .flatMap((l) => Object.keys(l.route.methods).map((m) => `${m.toUpperCase()} ${l.route.path}`));
  expect(actual.sort()).toEqual([...PUBLIC_ROUTES, ...PROTECTED_ROUTES.map(([route]) => route)].sort());
});

describe("rol matrisi", () => {
  // Belirteçteki rol hep VIEWER: karar veritabanındaki role göre verilmeli.
  const cases = PROTECTED_ROUTES.flatMap(([route, handler, allowed]) =>
    ALL.map((role) => [role, route, allowed.includes(role) ? 200 : 403, handler])
  );
  test.each(cases)("%s %s → %i", async (role, route, status, handler) => {
    openSession(role);
    const res = await call(route);
    expect(res.status).toBe(status);
    expect(called).toEqual(status === 200 ? [handler] : []);
  });
});

describe("oturum", () => {
  test.each(PROTECTED_ROUTES.map(([route]) => route))("%s belirteçsiz 401", async (route) => {
    const res = await call(route, null);
    expect(res.status).toBe(401);
    expect(called).toEqual([]);
  });

  const admin = { id: "admin-1", role: "SUPER_ADMIN" };
  const adminPayload = { ...admin, type: "admin", sid: "sess-1" };
  test.each([
    ["süresi dolmuş", () => jwt.sign(adminPayload, process.env.ADMIN_JWT_SECRET, { expiresIn: -10 })],
    ["mobil sırla imzalı", () => jwt.sign(adminPayload, process.env.JWT_SECRET)],
    ["refresh", () => generateAdminRefreshToken(admin, "sess-1", "jti")],
    ["TOTP ara adımı", () => generateAdminChallengeToken(admin)],
    ["oturum kimliği olmayan", () => generateAdminAccessToken(admin)],
  ])("%s belirteç 401", async (_ad, token) => {
    const res = await call("GET /users", token());
    expect(res.status).toBe(401);
    expect(called).toEqual([]);
  });

  test("iptal edilmiş oturum 401", async () => {
    session = null;
    expect((await call("GET /users")).status).toBe(401);
  });

  test("devre dışı hesap 401", async () => {
    openSession("SUPER_ADMIN", { isActive: false });
    expect((await call("GET /users")).status).toBe(401);
  });
});

describe("iki adımlı doğrulama kurulmamış Süper Admin", () => {
  test.each(PROTECTED_ROUTES.map(([route]) => [route, route.includes(" /auth/") ? 200 : 403]))(
    "%s → %i",
    async (route, status) => {
      openSession("SUPER_ADMIN", { totpEnabledAt: null });
      expect((await call(route)).status).toBe(status);
    }
  );
});

describe("kişisel veri maskeleme", () => {
  test("Salt okunur rol maskeli görür", async () => {
    openSession("VIEWER");
    const [item] = (await call("GET /users")).body.data.items;
    expect(item).toEqual({ email: "a***@ornek.com", phone: "055***67", iban: "TR12 **** **** 0001" });
  });

  test("Destek rolü açık görür", async () => {
    openSession("SUPPORT");
    expect((await call("GET /users")).body.data.items).toEqual([PII]);
  });
});
