/** Kenar çubuğu ve komut paleti için tek menü tanımı. `perm` yoksa herkes görür. */
export const NAV = [
  {
    title: null,
    items: [{ href: "/", label: "Genel bakış", icon: "dashboard", perm: "dashboard.view", exact: true }],
  },
  {
    title: "Müşteriler",
    items: [
      { href: "/customers", label: "Yöneticiler", icon: "users", perm: "customers.view" },
      { href: "/explorer", label: "Bina gezgini", icon: "building", perm: "customers.view" },
      { href: "/search", label: "Kişi arama", icon: "search", perm: "customers.view" },
    ],
  },
  {
    title: "Gelir",
    items: [
      { href: "/subscriptions", label: "Abonelikler", icon: "subscription", perm: "customers.view", alert: "subscriptions" },
      { href: "/subscriptions/promos", label: "Promosyonlar", icon: "gift", perm: "customers.view" },
    ],
  },
  {
    title: "Operasyon",
    items: [
      { href: "/ops/dekonts", label: "Dekont kuyruğu", icon: "dekont", perm: "dekonts.view", alert: "dekonts" },
      { href: "/ops/tickets", label: "Talep moderasyonu", icon: "ticket", perm: "tickets.view" },
      { href: "/broadcast", label: "Bildirim gönder", icon: "megaphone", perm: "notifications.broadcast" },
    ],
  },
  {
    title: "Analitik",
    items: [{ href: "/analytics", label: "Kullanım ve büyüme", icon: "analytics", perm: "analytics.view" }],
  },
  {
    title: "Sistem",
    items: [
      { href: "/team", label: "Ekip", icon: "team", perm: "team.manage" },
      { href: "/audit", label: "Denetim kayıtları", icon: "shield", perm: "audit.view" },
      { href: "/backups", label: "Yedekler", icon: "backup", perm: "backups.manage" },
      { href: "/system", label: "Sistem durumu", icon: "pulse", perm: "system.view" },
      { href: "/security", label: "Hesap güvenliği", icon: "key" },
    ],
  },
];

export function isActive(item, path) {
  if (item.exact) return path === item.href;
  if (item.href === "/subscriptions" && path.startsWith("/subscriptions/promos")) return false;
  return path === item.href || path.startsWith(item.href + "/");
}

export function visibleNav(can) {
  return NAV.map((g) => ({ ...g, items: g.items.filter((i) => !i.perm || can(i.perm)) })).filter((g) => g.items.length);
}
