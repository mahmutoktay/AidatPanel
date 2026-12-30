// Sayfa çizim testleri için sahte backend admin API'si. Gerçek yanıt şekillerini taklit eder.
import http from "node:http";

const NOW = new Date().toISOString();
const ID = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const ALL_PERMISSIONS = [
  "dashboard.view", "customers.view", "customers.pii", "users.resetPassword", "users.close", "subscriptions.grant",
  "promos.create", "dekonts.view", "tickets.view", "analytics.view", "notifications.broadcast", "audit.view",
  "data.export", "system.view", "backups.manage", "team.manage",
];

const page = (items) => ({ items, total: items.length, page: 1, limit: 25, totalPages: 1 });
const metric = (value, previous = 0) => ({ value, previous, change: previous ? 10 : null, trend: "good" });

function admin(role, permissions, extra = {}) {
  return {
    id: ID(1), email: "ekip@example.com", name: "Test <Yönetici>", role, roleLabel: "Süper Admin", permissions,
    totpEnabled: true, requiresTotpSetup: false, recoveryCodesLeft: 8, passwordChangedAt: NOW, sessionId: ID(9), ...extra,
  };
}

const manager = {
  id: ID(2), name: "Ayşe <b>Yılmaz</b>", email: "a***@example.com", phone: "0532***", role: "MANAGER", createdAt: NOW, deletedAt: null,
  subscription: { status: "ACTIVE", plan: "monthly", platform: "android", currentPeriodEnd: NOW },
  managedBuildings: [{ id: ID(3), name: "Gül Apt.", city: "İstanbul", district: "Kadıköy", apartmentCount: 3 }],
  managedSites: [{ id: ID(4), name: "Lale Sitesi", city: "Ankara", district: null }],
  sessions: [{ id: ID(5), deviceLabel: "Pixel", platform: "android", lastSeenAt: NOW, createdAt: NOW }],
};

const overview = {
  period: { days: 30 },
  revenue: { mrr: metric(990), arr: 11880, paidSubscriptions: 10, trialSubscriptions: 2, grantedSubscriptions: 1, expiringIn7Days: 1,
    newPaid: metric(3, 2), churned: { ...metric(1, 2), trend: "good" }, churnRate: 9.1, priceNote: "Tahmini." },
  growth: { newManagers: metric(5, 4), newResidents: 12, series: [{ date: "2026-12-15", managers: 1, paidSubs: 0 }, { date: "2026-12-16", managers: 2, paidSubs: 1 }] },
  engagement: { managerDau: 3, managerMau: 9, managerStickiness: 33, residentDau: 10, residentMau: 40 },
  funnel: [{ key: "signup", label: "Kayıt oldu", count: 5, rate: 100 }, { key: "building", label: "Bina ekledi", count: 3, rate: 60 }],
  collection: { dueCount: 10, expected: 5000, collected: 4000.5, rate: 80, overdueOpenCount: 2, overdueOpenAmount: 1000, previousRate: 70 },
  dekonts: { pending: 2, oldestPendingHours: 30, stuckProcessing: 1, periodTotal: 20, autoMatchRate: 75, failedCount: 1, medianReviewHours: 0.5 },
  tickets: { created: 4, open: 2, reported: 1, needsReview: 0, responseRate: 50, medianFirstResponseHours: 3 },
  plans: [{ plan: "monthly", count: 8 }, { plan: "annual", count: 2 }],
  platforms: [{ platform: "android", count: 7 }, { platform: "admin_grant", count: 3 }],
};

const health = {
  process: { uptimeSeconds: 90000, node: "v24.0.0", rssMb: 120, heapUsedMb: 60, env: "production" },
  database: { ok: true, sizeBytes: 50_000_000, latencyMs: 3 },
  backups: { last: { completedAt: NOW }, lastFailed: { createdAt: NOW, errorMessage: "pg_dump <hata>" }, failedLast7Days: 1, ageHours: 50 },
  queues: { dekontPending: 2, dekontStuck: 1 },
  admin: { lockedAccounts: 1, activeSessions: 3 },
  config: [{ key: "RESEND_API_KEY", label: "E-posta (Resend)", configured: false }],
  checks: [{ key: "db", label: "Veritabanı", status: "ok", detail: "3 ms" }, { key: "job:x", label: "İş", status: "warning", detail: "gecikti" }],
};

function routes(state) {
  return {
    "GET /auth/me": () => [state.me ? 200 : 401, state.me],
    "GET /notifications": () => [200, [{ id: ID(6), title: "Yeni <yedek>", body: "Tamamlandı", isRead: false, createdAt: NOW }]],
    "GET /dashboard/alerts": () => [200, [{ severity: "danger", label: "İnceleme bekleyen dekont", count: 2, href: "/ops/dekonts?status=NEEDS_MANAGER_REVIEW" },
      { severity: "warning", label: "7 gün içinde bitecek abonelik", count: 1, href: "/growth?expiringWithinDays=7" }]],
    "GET /dashboard/overview": () => [200, overview],
    "GET /system/health": () => [200, health],
    "GET /users": () => [200, page([{ ...manager, isDeleted: false, buildingCount: 1 }])],
    "GET /users/:id": () => [200, manager],
    "GET /hierarchy/managers/:id/health": () => [200, { score: 62, level: "watch", components: {}, lastSeenAt: NOW, daysSinceSeen: 2, apartmentCount: 3,
      occupiedApartments: 2, occupancy: 67, collectionRate90d: 55, pendingDekonts: 0, openTickets: 1, subscription: { daysLeft: 5 },
      risks: ["Son 90 günde tahsilat oranı %60'ın altında."], timeline: [{ at: NOW, type: "admin", label: "SUBSCRIPTION_GRANT", by: "Ekip" }, { at: NOW, type: "signup", label: "Kayıt oldu" }] }],
    "GET /hierarchy/managers": () => [200, page([{ id: ID(2), name: "Ayşe", email: "a@x", phone: null, buildingCount: 1, subStatus: "ACTIVE", subPlan: "monthly", city: "İstanbul" }])],
    "GET /hierarchy/managers/:id": () => [200, { ...manager }],
    "GET /hierarchy/buildings/:id": () => [200, { id: ID(3), name: "Gül Apt.", city: "İstanbul", manager: { id: ID(2), name: "Ayşe" },
      apartments: [{ id: ID(7), number: "1", floor: 0, residentId: ID(8), residentName: "Ali", hasResident: true, hasOverdue: true }, { id: ID(10), number: "2", floor: 1, hasResident: false, hasOverdue: false }] }],
    "GET /hierarchy/apartments/:id": () => [200, { id: ID(7), number: "1", floor: 0, building: { id: ID(3), name: "Gül Apt.", manager: { id: ID(2), name: "Ayşe" } },
      resident: { id: ID(8), name: "Ali", email: "ali@x", deletedAt: null }, paymentHabits: { onTimeRate: 50, overdueCount: 1 } }],
    "GET /residents": () => [200, page([{ id: ID(8), name: "Ali", email: null, phone: null, createdAt: NOW, apartment: { number: "1", building: { name: "Gül", manager: { id: ID(2), name: "Ayşe" } } } }])],
    "GET /subscriptions": () => [200, page([{ id: ID(11), plan: "monthly", status: "ACTIVE", platform: "ios", currentPeriodEnd: NOW, user: { id: ID(2), name: "Ayşe", email: "a@x", managedBuildings: [] } }])],
    "GET /promos": () => [200, page([{ id: ID(12), type: "FREE_PERIOD", durationDays: 30, reason: "Telafi", createdAt: NOW, user: { id: ID(2), name: "Ayşe" }, grantedBy: { name: "Ekip" } }])],
    "GET /dekonts/summary": () => [200, { byStatus: [{ status: "NEEDS_MANAGER_REVIEW", count: 2 }, { status: "PAYMENT_APPLIED", count: 5 }], failedCount: 1, avgConfidence: 0.82, topErrors: [{ error: "Tutar okunamadı", count: 1 }] }],
    "GET /dekonts": () => [200, page([{ id: ID(13), status: "EXTRACT_FAILED", parsedAmount: "1250.50", aiConfidence: 0.4, parseError: "Okunamadı", createdAt: NOW,
      apartmentId: ID(7), building: { id: ID(3), name: "Gül", city: "İstanbul", managerId: ID(2), manager: { name: "Ayşe" } }, uploadedBy: { id: ID(8), name: "Ali" } }])],
    "GET /tickets/summary": () => [200, { reportedCount: 1, needsReviewCount: 0 }],
    "GET /tickets": () => [200, page([{ id: ID(14), title: "Asansör <arıza>", status: "OPEN", category: "MALFUNCTION", isReported: true, needsReview: false, createdAt: NOW,
      residentId: ID(8), residentName: "Ali", apartmentId: ID(7), buildingId: ID(3), apartmentNumber: "1", buildingName: "Gül" }])],
    "GET /analytics/active-users": () => [200, [{ date: "2026-12-15", role: "MANAGER", activeUsers: 2 }, { date: "2026-12-15", role: "RESIDENT", activeUsers: 5 }]],
    "GET /team": () => [200, { members: [{ ...state.me, isActive: true, lastLoginAt: NOW, activeSessions: 1 }, { id: ID(15), email: "destek@example.com", name: "Destek", role: "SUPPORT", roleLabel: "Destek", isActive: true, lastLoginAt: null, totpEnabled: false, locked: true, activeSessions: 1 }],
      invites: [{ id: ID(16), email: "yeni@example.com", role: "VIEWER", targetAdminId: null, expiresAt: NOW, invitedBy: { name: "Test" } }] }],
    "GET /auth/sessions": () => [200, [{ id: ID(9), userAgent: "Mozilla/5.0 (X11; Linux x86_64) Chrome/130", createdAt: NOW, lastUsedAt: NOW, current: true }, { id: ID(17), userAgent: "Firefox/1", createdAt: NOW, lastUsedAt: NOW, current: false }]],
    "POST /auth/totp/setup": () => [200, { secret: "JBSWY3DPEHPK3PXP", otpauthUri: "otpauth://totp/AidatPanel%20Admin:ekip@example.com?secret=JBSWY3DPEHPK3PXP" }],
    "GET /audit-logs": () => [200, page([{ id: ID(18), action: "SUBSCRIPTION_GRANT", targetType: "User", targetId: ID(2), ipAddress: "127.0.0.1", metadata: { reason: "Telafi" }, createdAt: NOW, admin: { id: ID(1), name: "Test" } }])],
    "GET /backups": () => [200, [{ id: ID(19), filename: "aidatpanel-2026.sql.gz", status: "COMPLETED", sizeBytes: 1048576, createdAt: NOW, createdBy: null }, { id: ID(20), filename: "x.sql.gz", status: "FAILED", errorMessage: "disk dolu", createdAt: NOW }]],
    "GET /export/:kind": () => [200, { filename: "yoneticiler.csv", rowCount: 1, csv: "﻿Ad;E-posta\r\nAyşe;a***" }],
    "GET /auth/invite/:token": () => [200, { email: "yeni@example.com", name: null, role: "VIEWER", roleLabel: "Salt okunur", kind: "invite", expiresAt: NOW }],
  };
}

export function startMockApi(state) {
  const table = routes(state);
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    const path = url.pathname.replace(/^\/api\/v1\/admin/, "");
    const key = `${req.method} ${path.replace(/[0-9a-f-]{36}/g, ":id").replace(/^\/auth\/invite\/[^/]+$/, "/auth/invite/:token").replace(/^\/export\/\w+$/, "/export/:kind")}`;
    const handler = table[key];
    let status = 404;
    let body = { success: false, message: `Mock yok: ${key}`, data: null };
    if (handler) {
      const [s, data] = handler();
      status = s;
      body = s < 400 ? { success: true, data } : { success: false, message: "Oturum yok.", data: null };
    }
    state.calls.push(key);
    state.ips?.push([key, req.headers["x-forwarded-for"]]);
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

export { admin };
