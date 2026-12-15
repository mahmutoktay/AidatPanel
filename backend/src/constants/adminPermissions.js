/**
 * Admin panel rol → izin haritası. Tek kaynak: backend uçları `requirePermission` ile,
 * admin panel arayüzü `/admin/auth/me` yanıtındaki `permissions` listesiyle bunu kullanır.
 */

export const ADMIN_ROLES = ["SUPER_ADMIN", "OPERATIONS", "SUPPORT", "VIEWER"];

export const ADMIN_ROLE_LABELS = {
  SUPER_ADMIN: "Süper Admin",
  OPERATIONS: "Operasyon",
  SUPPORT: "Destek",
  VIEWER: "Salt okunur",
};

export const PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard.view",
  CUSTOMERS_VIEW: "customers.view",
  /** Maskesiz e-posta/telefon/IBAN görme. Yoksa yanıtlar maskelenir. */
  CUSTOMERS_PII: "customers.pii",
  USERS_RESET_PASSWORD: "users.resetPassword",
  USERS_CLOSE: "users.close",
  SUBSCRIPTIONS_GRANT: "subscriptions.grant",
  PROMOS_CREATE: "promos.create",
  DEKONTS_VIEW: "dekonts.view",
  TICKETS_VIEW: "tickets.view",
  ANALYTICS_VIEW: "analytics.view",
  NOTIFICATIONS_BROADCAST: "notifications.broadcast",
  AUDIT_VIEW: "audit.view",
  EXPORT: "data.export",
  SYSTEM_VIEW: "system.view",
  BACKUPS_MANAGE: "backups.manage",
  TEAM_MANAGE: "team.manage",
};

const ALL = Object.values(PERMISSIONS);
const P = PERMISSIONS;

export const ROLE_PERMISSIONS = {
  SUPER_ADMIN: ALL,
  OPERATIONS: ALL.filter((p) => ![P.USERS_CLOSE, P.BACKUPS_MANAGE, P.TEAM_MANAGE].includes(p)),
  SUPPORT: [
    P.DASHBOARD_VIEW,
    P.CUSTOMERS_VIEW,
    P.CUSTOMERS_PII,
    P.USERS_RESET_PASSWORD,
    P.SUBSCRIPTIONS_GRANT,
    P.PROMOS_CREATE,
    P.DEKONTS_VIEW,
    P.TICKETS_VIEW,
    P.ANALYTICS_VIEW,
    P.AUDIT_VIEW,
  ],
  VIEWER: [P.DASHBOARD_VIEW, P.CUSTOMERS_VIEW, P.DEKONTS_VIEW, P.TICKETS_VIEW, P.ANALYTICS_VIEW],
};

export function permissionsForRole(role) {
  return ROLE_PERMISSIONS[role] ?? [];
}

export function hasPermission(role, permission) {
  return permissionsForRole(role).includes(permission);
}

/** İki adımlı doğrulamanın zorunlu olduğu roller. */
export const TOTP_REQUIRED_ROLES = ["SUPER_ADMIN"];

export function isTotpRequired(role) {
  return TOTP_REQUIRED_ROLES.includes(role);
}
