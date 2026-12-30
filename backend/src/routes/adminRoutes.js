import express from "express";
import {
  adminLogin,
  adminLoginTotp,
  adminRefresh,
  changeAdminPassword,
  totpSetup,
  totpEnable,
  totpDisable,
  totpRecoveryCodes,
  listMySessions,
  revokeMySession,
  revokeMyOtherSessions,
  getInvite,
  acceptInvite,
  listTeam,
  createInvite,
  revokeInvite,
  updateMember,
  memberPasswordLink,
  memberResetTotp,
  memberUnlock,
  memberRevokeSessions,
  dashboardOverview,
  systemHealth,
  managerHealth,
  exportCsv,
  adminLogout,
  adminMe,
  listUsers,
  getUser,
  resetUserPassword,
  closeUserAccount,
  listSubscriptions,
  grantSubscription,
  grantSubscriptionByContact,
  listPromos,
  createPromo,
  dekontSummary,
  listDekonts,
  ticketSummary,
  listTickets,
  listResidents,
  paymentHabits,
  dashboardKpis,
  dashboardAlerts,
  dashboardInsights,
  dashboardSegments,
  hierarchyManagers,
  hierarchyManagerDetail,
  hierarchyBuildingDetail,
  hierarchyApartmentDetail,
  previewBroadcast,
  activeUsers,
  listNotifications,
  readNotification,
  broadcastNotification,
  listAuditLogs,
  createBackup,
  listBackups,
  backupDownloadToken,
  downloadBackup,
} from "../controllers/adminController.js";
import {
  adminAuthMiddleware,
  adminIpAllowlist,
  requirePermission,
  maskPiiForRestrictedRoles,
} from "../middlewares/adminAuthMiddleware.js";
import { PERMISSIONS as P } from "../constants/adminPermissions.js";
import { adminAuthLimiter, adminAuthIpLimiter, adminRefreshLimiter } from "../middlewares/adminRateLimitMiddleware.js";
import { strictLimiter } from "../middlewares/rateLimitMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { adminSchemas } from "../validators/adminSchemas.js";

const router = express.Router();

router.use(adminIpAllowlist);

const loginLimiters = [adminAuthIpLimiter, adminAuthLimiter];
router.post("/auth/login", loginLimiters, validate(adminSchemas.login), adminLogin);
router.post("/auth/login/totp", loginLimiters, validate(adminSchemas.loginTotp), adminLoginTotp);
router.post("/auth/refresh", adminRefreshLimiter, validate(adminSchemas.refresh), adminRefresh);
router.get("/auth/invite/:token", loginLimiters, getInvite);
router.post("/auth/invite/accept", loginLimiters, validate(adminSchemas.acceptInvite), acceptInvite);

router.use(adminAuthMiddleware);
router.use(maskPiiForRestrictedRoles);

// Kendi hesabı (her rol)
router.post("/auth/logout", adminLogout);
router.get("/auth/me", adminMe);
router.post("/auth/password", strictLimiter, validate(adminSchemas.changePassword), changeAdminPassword);
router.post("/auth/totp/setup", strictLimiter, totpSetup);
router.post("/auth/totp/enable", strictLimiter, validate(adminSchemas.totpCode), totpEnable);
router.post("/auth/totp/disable", strictLimiter, validate(adminSchemas.totpDisable), totpDisable);
router.post("/auth/totp/recovery-codes", strictLimiter, validate(adminSchemas.totpCode), totpRecoveryCodes);
router.get("/auth/sessions", listMySessions);
router.post("/auth/sessions/revoke-others", revokeMyOtherSessions);
router.delete("/auth/sessions/:id", validate(adminSchemas.idParam), revokeMySession);

// Ekip yönetimi (Süper Admin)
router.get("/team", requirePermission(P.TEAM_MANAGE), listTeam);
router.post("/team/invites", requirePermission(P.TEAM_MANAGE), strictLimiter, validate(adminSchemas.createInvite), createInvite);
router.delete("/team/invites/:id", requirePermission(P.TEAM_MANAGE), validate(adminSchemas.idParam), revokeInvite);
router.patch("/team/:id", requirePermission(P.TEAM_MANAGE), validate(adminSchemas.idParam), validate(adminSchemas.updateMember), updateMember);
router.post("/team/:id/password-link", requirePermission(P.TEAM_MANAGE), strictLimiter, validate(adminSchemas.idParam), memberPasswordLink);
router.post("/team/:id/reset-totp", requirePermission(P.TEAM_MANAGE), validate(adminSchemas.idParam), memberResetTotp);
router.post("/team/:id/unlock", requirePermission(P.TEAM_MANAGE), validate(adminSchemas.idParam), memberUnlock);
router.post("/team/:id/revoke-sessions", requirePermission(P.TEAM_MANAGE), validate(adminSchemas.idParam), memberRevokeSessions);

router.get("/dashboard/overview", requirePermission(P.DASHBOARD_VIEW), validate(adminSchemas.overview), dashboardOverview);
router.get("/system/health", requirePermission(P.SYSTEM_VIEW), systemHealth);
router.get("/hierarchy/managers/:id/health", requirePermission(P.CUSTOMERS_VIEW), validate(adminSchemas.idParam), managerHealth);
router.get("/export/:kind", requirePermission(P.EXPORT), validate(adminSchemas.exportKind), exportCsv);
router.get("/dashboard/kpis", requirePermission(P.DASHBOARD_VIEW), dashboardKpis);
router.get("/dashboard/alerts", requirePermission(P.DASHBOARD_VIEW), dashboardAlerts);
router.get("/dashboard/insights", requirePermission(P.DASHBOARD_VIEW), dashboardInsights);
router.get("/dashboard/segments", requirePermission(P.DASHBOARD_VIEW), dashboardSegments);

router.get("/hierarchy/managers", requirePermission(P.CUSTOMERS_VIEW), validate(adminSchemas.listManagers), hierarchyManagers);
router.get("/hierarchy/managers/:id", requirePermission(P.CUSTOMERS_VIEW), hierarchyManagerDetail);
router.get("/hierarchy/buildings/:id", requirePermission(P.CUSTOMERS_VIEW), hierarchyBuildingDetail);
router.get("/hierarchy/apartments/:id", requirePermission(P.CUSTOMERS_VIEW), hierarchyApartmentDetail);

router.get("/users", requirePermission(P.CUSTOMERS_VIEW), validate(adminSchemas.listUsers), listUsers);
router.get("/users/:id", requirePermission(P.CUSTOMERS_VIEW), getUser);
router.post("/users/:id/reset-password", requirePermission(P.USERS_RESET_PASSWORD), strictLimiter, resetUserPassword);
router.post("/users/:id/close-account", requirePermission(P.USERS_CLOSE), strictLimiter, validate(adminSchemas.closeAccount), closeUserAccount);

router.get("/subscriptions", requirePermission(P.CUSTOMERS_VIEW), validate(adminSchemas.listSubscriptions), listSubscriptions);
router.post("/subscriptions/grant", requirePermission(P.SUBSCRIPTIONS_GRANT), strictLimiter, validate(adminSchemas.grantByContact), grantSubscriptionByContact);
router.post("/subscriptions/:userId/grant", requirePermission(P.SUBSCRIPTIONS_GRANT), strictLimiter, validate(adminSchemas.grantSubscription), grantSubscription);

router.get("/promos", requirePermission(P.CUSTOMERS_VIEW), validate(adminSchemas.pageOnly), listPromos);
router.post("/promos", requirePermission(P.PROMOS_CREATE), strictLimiter, validate(adminSchemas.createPromo), createPromo);

router.get("/dekonts/summary", requirePermission(P.DEKONTS_VIEW), dekontSummary);
router.get("/dekonts", requirePermission(P.DEKONTS_VIEW), validate(adminSchemas.listDekonts), listDekonts);

router.get("/tickets/summary", requirePermission(P.TICKETS_VIEW), ticketSummary);
router.get("/tickets", requirePermission(P.TICKETS_VIEW), validate(adminSchemas.listTickets), listTickets);

router.get("/residents", requirePermission(P.CUSTOMERS_VIEW), validate(adminSchemas.listResidents), listResidents);
router.get("/residents/:id/payment-habits", requirePermission(P.CUSTOMERS_VIEW), paymentHabits);

router.get("/analytics/active-users", requirePermission(P.ANALYTICS_VIEW), validate(adminSchemas.analytics), activeUsers);

router.get("/notifications", listNotifications);
router.patch("/notifications/:id/read", readNotification);
router.post("/notifications/broadcast", requirePermission(P.NOTIFICATIONS_BROADCAST), strictLimiter, validate(adminSchemas.broadcast), broadcastNotification);
router.post("/notifications/preview", requirePermission(P.NOTIFICATIONS_BROADCAST), validate(adminSchemas.broadcastPreview), previewBroadcast);

router.get("/audit-logs", requirePermission(P.AUDIT_VIEW), validate(adminSchemas.listAuditLogs), listAuditLogs);

router.post("/backups/create", requirePermission(P.BACKUPS_MANAGE), strictLimiter, createBackup);
router.get("/backups", requirePermission(P.BACKUPS_MANAGE), listBackups);
router.post("/backups/:id/download-token", requirePermission(P.BACKUPS_MANAGE), strictLimiter, backupDownloadToken);
router.get("/backups/:id/download", requirePermission(P.BACKUPS_MANAGE), downloadBackup);

export default router;
