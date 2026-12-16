/**
 * Admin "Genel Bakış", "Sistem durumu", yönetici sağlık puanı ve CSV dışa aktarma.
 * Yalnız okuma yapar; para toplamları kuruş üzerinden (utils/money.js).
 */
import { prisma } from "../../config/db.js";
import { HttpError } from "../../utils/httpError.js";
import { fromCents, toCents } from "../../utils/money.js";
import { getJobHealth } from "../../jobs/jobHealth.js";
import { maskEmail, maskPhone } from "../../utils/piiMasking.js";
import { writeAdminAuditLog } from "./adminAuditService.js";

const DAY = 24 * 60 * 60 * 1000;
const PENDING_DEKONT = ["NEEDS_MANAGER_REVIEW", "UNMATCHED", "PARSE_LOW_CONFIDENCE", "MATCH_AMBIGUOUS"];
const SUCCESS_DEKONT = ["MATCHED", "PAYMENT_APPLIED", "PAYMENT_PARTIAL"];
const IN_FLIGHT_DEKONT = ["RECEIVED", "EXTRACTING", "PARSED", "MATCHING"];
const GRANT_PLATFORM = "admin_grant";

/**
 * Plan başına aylık TL karşılığı (tahmini MRR). Mağaza fiyatı RevenueCat'te; burada yalnız tahmin.
 * `ADMIN_PLAN_PRICES_TRY` ile değiştirilebilir: {"monthly":99,"annual":799,...} (yıllık planlar yıllık fiyatla verilir).
 */
export function planMonthlyPrices() {
  const defaults = { monthly: 99, annual: 799, business_monthly: 99, business_annual: 799 };
  let prices = defaults;
  try {
    if (process.env.ADMIN_PLAN_PRICES_TRY) prices = { ...defaults, ...JSON.parse(process.env.ADMIN_PLAN_PRICES_TRY) };
  } catch {
    prices = defaults;
  }
  const monthly = {};
  for (const [plan, price] of Object.entries(prices)) {
    monthly[plan] = plan.includes("annual") ? Number(price) / 12 : Number(price);
  }
  return monthly;
}

function pctChange(current, previous) {
  if (!previous) return current > 0 ? null : 0;
  return Math.round(((current - previous) / previous) * 100);
}

function metric(value, previous, { invert = false, unit } = {}) {
  const change = previous === undefined ? null : pctChange(value, previous);
  let trend = "flat";
  if (change !== null && change !== 0) trend = (change > 0) !== invert ? "good" : "bad";
  return { value, previous: previous ?? null, change, trend, ...(unit ? { unit } : {}) };
}

function median(values) {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function round1(n) {
  return n === null || n === undefined ? null : Math.round(n * 10) / 10;
}

function dayKey(d) {
  return new Date(d).toISOString().slice(0, 10);
}

async function activeUsersBetween(role, from, to) {
  return prisma.user.count({
    where: { role, deletedAt: null, sessions: { some: { lastSeenAt: { gte: from, lt: to } } } },
  });
}

async function revenueSnapshot() {
  const paid = await prisma.subscription.findMany({
    where: { status: "ACTIVE", platform: { not: GRANT_PLATFORM } },
    select: { plan: true },
  });
  const prices = planMonthlyPrices();
  const mrr = paid.reduce((sum, s) => sum + (prices[s.plan] ?? prices.monthly ?? 0), 0);
  return { paidCount: paid.length, mrr: Math.round(mrr) };
}

async function funnel(since) {
  const base = { role: "MANAGER", deletedAt: null, createdAt: { gte: since } };
  const apartments = (extra = {}) => ({ managedBuildings: { some: { apartments: { some: extra } } } });
  const [signups, withBuilding, withApartment, withResident, withDue, withPayment, paid] = await Promise.all([
    prisma.user.count({ where: base }),
    prisma.user.count({ where: { ...base, managedBuildings: { some: {} } } }),
    prisma.user.count({ where: { ...base, ...apartments() } }),
    prisma.user.count({ where: { ...base, ...apartments({ resident: { isNot: null } }) } }),
    prisma.user.count({ where: { ...base, ...apartments({ dues: { some: {} } }) } }),
    prisma.user.count({ where: { ...base, ...apartments({ dues: { some: { payments: { some: {} } } } }) } }),
    prisma.user.count({
      where: { ...base, subscription: { status: "ACTIVE", platform: { not: GRANT_PLATFORM } } },
    }),
  ]);
  const steps = [
    { key: "signup", label: "Kayıt oldu", count: signups },
    { key: "building", label: "Bina ekledi", count: withBuilding },
    { key: "apartment", label: "Daire ekledi", count: withApartment },
    { key: "resident", label: "Sakin katıldı", count: withResident },
    { key: "due", label: "Aidat oluşturdu", count: withDue },
    { key: "payment", label: "İlk ödeme alındı", count: withPayment },
    { key: "paid", label: "Ücretli abone", count: paid },
  ];
  return steps.map((s) => ({ ...s, rate: signups ? Math.round((s.count / signups) * 100) : 0 }));
}

async function collection(since, until) {
  // Kural 4: sakini olmayan daireler tahsilat istatistiğine girmez; muaf (WAIVED) aidatlar da.
  const where = {
    dueDate: { gte: since, lt: until },
    status: { not: "WAIVED" },
    apartment: { resident: { isNot: null } },
  };
  const [expected, collected, overdueOpen] = await Promise.all([
    prisma.due.aggregate({ where, _sum: { amount: true }, _count: { _all: true } }),
    prisma.duePayment.aggregate({ where: { due: where }, _sum: { amount: true } }),
    prisma.due.aggregate({
      where: { status: "OVERDUE", apartment: { resident: { isNot: null } } },
      _sum: { amount: true },
      _count: { _all: true },
    }),
  ]);
  const expectedCents = toCents(expected._sum.amount ?? 0);
  const collectedCents = Math.min(toCents(collected._sum.amount ?? 0), expectedCents || Infinity);
  return {
    dueCount: expected._count._all,
    expected: fromCents(expectedCents),
    collected: fromCents(collectedCents),
    rate: expectedCents ? Math.round((collectedCents / expectedCents) * 100) : null,
    overdueOpenCount: overdueOpen._count._all,
    overdueOpenAmount: fromCents(toCents(overdueOpen._sum.amount ?? 0)),
  };
}

async function dekontHealth(since) {
  const now = Date.now();
  const [pending, oldestPending, stuck, periodTotal, periodSuccess, periodFailed, reviewed] = await Promise.all([
    prisma.dekont.count({ where: { status: { in: PENDING_DEKONT } } }),
    prisma.dekont.findFirst({
      where: { status: { in: PENDING_DEKONT } },
      orderBy: { createdAt: "asc" },
      select: { createdAt: true },
    }),
    prisma.dekont.count({
      where: { status: { in: IN_FLIGHT_DEKONT }, createdAt: { lt: new Date(now - 15 * 60 * 1000) } },
    }),
    prisma.dekont.count({ where: { createdAt: { gte: since }, status: { notIn: IN_FLIGHT_DEKONT } } }),
    prisma.dekont.count({ where: { createdAt: { gte: since }, status: { in: SUCCESS_DEKONT } } }),
    prisma.dekont.count({
      where: { createdAt: { gte: since }, status: { in: ["EXTRACT_FAILED", "RECIPIENT_MISMATCH", "REJECTED"] } },
    }),
    prisma.dekont.findMany({
      where: { reviewedAt: { gte: since } },
      select: { createdAt: true, reviewedAt: true },
      take: 2000,
    }),
  ]);
  const reviewHours = reviewed.map((d) => (d.reviewedAt - d.createdAt) / 3_600_000).filter((h) => h >= 0);
  return {
    pending,
    oldestPendingHours: oldestPending ? round1((now - oldestPending.createdAt) / 3_600_000) : null,
    stuckProcessing: stuck,
    periodTotal,
    autoMatchRate: periodTotal ? Math.round((periodSuccess / periodTotal) * 100) : null,
    failedCount: periodFailed,
    medianReviewHours: round1(median(reviewHours)),
  };
}

async function ticketHealth(since) {
  const [created, open, reported, needsReview, sample] = await Promise.all([
    prisma.ticket.count({ where: { createdAt: { gte: since } } }),
    prisma.ticket.count({ where: { status: { in: ["OPEN", "IN_PROGRESS"] } } }),
    prisma.ticket.count({ where: { isReported: true } }),
    prisma.ticket.count({ where: { needsReview: true } }),
    prisma.ticket.findMany({
      where: { createdAt: { gte: since } },
      select: {
        createdAt: true,
        status: true,
        updates: { where: { fromRole: "MANAGER" }, orderBy: { createdAt: "asc" }, take: 1, select: { createdAt: true } },
      },
      take: 2000,
    }),
  ]);
  const responded = sample.filter((t) => t.updates.length);
  const firstResponseHours = responded.map((t) => (t.updates[0].createdAt - t.createdAt) / 3_600_000);
  return {
    created,
    open,
    reported,
    needsReview,
    responseRate: sample.length ? Math.round((responded.length / sample.length) * 100) : null,
    medianFirstResponseHours: round1(median(firstResponseHours)),
  };
}

async function signupSeries(since, days) {
  const [managers, paidSubs] = await Promise.all([
    prisma.user.findMany({
      where: { role: "MANAGER", deletedAt: null, createdAt: { gte: since } },
      select: { createdAt: true },
    }),
    prisma.subscription.findMany({
      where: { createdAt: { gte: since }, platform: { not: GRANT_PLATFORM } },
      select: { createdAt: true },
    }),
  ]);
  const buckets = new Map();
  for (let i = days - 1; i >= 0; i -= 1) {
    buckets.set(dayKey(Date.now() - i * DAY), { date: dayKey(Date.now() - i * DAY), managers: 0, paidSubs: 0 });
  }
  for (const m of managers) buckets.get(dayKey(m.createdAt)) && (buckets.get(dayKey(m.createdAt)).managers += 1);
  for (const s of paidSubs) buckets.get(dayKey(s.createdAt)) && (buckets.get(dayKey(s.createdAt)).paidSubs += 1);
  return [...buckets.values()];
}

/** Genel bakış: seçili dönem (7/30/90 gün) ve bir önceki eşit dönem karşılaştırması. */
export async function getOverviewService({ days = 30 } = {}) {
  const now = new Date();
  const since = new Date(now.getTime() - days * DAY);
  const prevSince = new Date(now.getTime() - 2 * days * DAY);

  const [
    revenue,
    trialCount,
    grantedCount,
    expiring7d,
    newPaid,
    prevNewPaid,
    churned,
    prevChurned,
    newManagers,
    prevNewManagers,
    newResidents,
    managerDau,
    managerMau,
    residentDau,
    residentMau,
    funnelSteps,
    collectionNow,
    collectionPrev,
    dekont,
    tickets,
    series,
    planGroups,
    platformGroups,
  ] = await Promise.all([
    revenueSnapshot(),
    prisma.subscription.count({ where: { status: "TRIAL" } }),
    prisma.subscription.count({ where: { status: "ACTIVE", platform: GRANT_PLATFORM } }),
    prisma.subscription.count({
      where: { status: "ACTIVE", currentPeriodEnd: { gte: now, lte: new Date(now.getTime() + 7 * DAY) } },
    }),
    prisma.subscription.count({ where: { createdAt: { gte: since }, platform: { not: GRANT_PLATFORM } } }),
    prisma.subscription.count({
      where: { createdAt: { gte: prevSince, lt: since }, platform: { not: GRANT_PLATFORM } },
    }),
    prisma.subscription.count({ where: { status: { in: ["EXPIRED", "CANCELLED"] }, updatedAt: { gte: since } } }),
    prisma.subscription.count({
      where: { status: { in: ["EXPIRED", "CANCELLED"] }, updatedAt: { gte: prevSince, lt: since } },
    }),
    prisma.user.count({ where: { role: "MANAGER", deletedAt: null, createdAt: { gte: since } } }),
    prisma.user.count({ where: { role: "MANAGER", deletedAt: null, createdAt: { gte: prevSince, lt: since } } }),
    prisma.user.count({ where: { role: "RESIDENT", deletedAt: null, createdAt: { gte: since } } }),
    activeUsersBetween("MANAGER", new Date(now.getTime() - DAY), now),
    activeUsersBetween("MANAGER", new Date(now.getTime() - 30 * DAY), now),
    activeUsersBetween("RESIDENT", new Date(now.getTime() - DAY), now),
    activeUsersBetween("RESIDENT", new Date(now.getTime() - 30 * DAY), now),
    funnel(since),
    collection(since, now),
    collection(prevSince, since),
    dekontHealth(since),
    ticketHealth(since),
    signupSeries(since, days),
    prisma.subscription.groupBy({ by: ["plan"], where: { status: "ACTIVE" }, _count: { _all: true } }),
    prisma.subscription.groupBy({ by: ["platform"], where: { status: "ACTIVE" }, _count: { _all: true } }),
  ]);

  const churnBase = revenue.paidCount + churned;
  return {
    period: { days, since, until: now },
    revenue: {
      mrr: metric(revenue.mrr, undefined, { unit: "TRY" }),
      arr: revenue.mrr * 12,
      paidSubscriptions: revenue.paidCount,
      trialSubscriptions: trialCount,
      grantedSubscriptions: grantedCount,
      expiringIn7Days: expiring7d,
      newPaid: metric(newPaid, prevNewPaid),
      churned: metric(churned, prevChurned, { invert: true }),
      churnRate: churnBase ? round1((churned / churnBase) * 100) : null,
      priceNote: "Tahmini; plan fiyatları ADMIN_PLAN_PRICES_TRY ile ayarlanır.",
    },
    growth: {
      newManagers: metric(newManagers, prevNewManagers),
      newResidents,
      series,
    },
    engagement: {
      managerDau,
      managerMau,
      managerStickiness: managerMau ? Math.round((managerDau / managerMau) * 100) : null,
      residentDau,
      residentMau,
    },
    funnel: funnelSteps,
    collection: { ...collectionNow, previousRate: collectionPrev.rate },
    dekonts: dekont,
    tickets,
    plans: planGroups.map((p) => ({ plan: p.plan, count: p._count._all })),
    platforms: platformGroups.map((p) => ({ platform: p.platform || "unknown", count: p._count._all })),
  };
}

const MONITORED_ENV = [
  ["RESEND_API_KEY", "E-posta (Resend)"],
  ["REVENUECAT_WEBHOOK_SECRET", "RevenueCat webhook"],
  ["FIREBASE_SERVICE_ACCOUNT_PATH|FIREBASE_SERVICE_ACCOUNT_JSON|GOOGLE_APPLICATION_CREDENTIALS", "Firebase servis hesabı"],
  ["ADMIN_PANEL_URL", "Admin panel adresi"],
  ["DUE_AUTO_GENERATE_ENABLED", "Otomatik aidat işi"],
  ["TICKET_RESTRICTION_JOB_ENABLED", "Talep kısıtı işi"],
];

/** Sistem durumu: süreç, veritabanı, yedek, işler, kuyruk, yapılandırma (değerler değil, yalnız var/yok). */
export async function getSystemHealthService() {
  const now = Date.now();
  let dbOk = true;
  let dbSizeBytes = null;
  let dbLatencyMs = null;
  try {
    const t0 = Date.now();
    const rows = await prisma.$queryRaw`SELECT pg_database_size(current_database())::bigint AS size`;
    dbLatencyMs = Date.now() - t0;
    dbSizeBytes = rows?.[0]?.size != null ? Number(rows[0].size) : null;
  } catch {
    dbOk = false;
  }

  const [lastBackup, lastFailedBackup, failedBackups7d, lockedAdmins, activeAdminSessions, stuckDekonts, pendingDekonts] =
    await Promise.all([
      prisma.dbBackup.findFirst({
        where: { status: "COMPLETED" },
        orderBy: { completedAt: "desc" },
        select: { completedAt: true, sizeBytes: true, filename: true },
      }),
      prisma.dbBackup.findFirst({
        where: { status: "FAILED" },
        orderBy: { createdAt: "desc" },
        select: { createdAt: true, errorMessage: true },
      }),
      prisma.dbBackup.count({ where: { status: "FAILED", createdAt: { gte: new Date(now - 7 * DAY) } } }),
      prisma.adminUser.count({ where: { lockedUntil: { gt: new Date() } } }),
      prisma.adminSession.count({ where: { revokedAt: null, expiresAt: { gt: new Date() } } }),
      prisma.dekont.count({
        where: { status: { in: IN_FLIGHT_DEKONT }, createdAt: { lt: new Date(now - 15 * 60 * 1000) } },
      }),
      prisma.dekont.count({ where: { status: { in: PENDING_DEKONT } } }),
    ]);

  const backupAgeHours = lastBackup?.completedAt ? round1((now - lastBackup.completedAt) / 3_600_000) : null;
  const mem = process.memoryUsage();
  const checks = [];
  checks.push({ key: "db", label: "Veritabanı", status: dbOk ? "ok" : "error", detail: dbOk ? `${dbLatencyMs} ms` : "Bağlantı kurulamadı" });
  checks.push({
    key: "backup",
    label: "Son başarılı yedek",
    status: backupAgeHours === null ? "warning" : backupAgeHours > 48 ? "warning" : "ok",
    detail: backupAgeHours === null ? "Hiç yedek yok" : `${backupAgeHours} saat önce`,
  });
  checks.push({
    key: "dekontQueue",
    label: "Dekont işleme kuyruğu",
    status: stuckDekonts > 0 ? "warning" : "ok",
    detail: stuckDekonts > 0 ? `${stuckDekonts} dekont 15 dakikadan uzun süredir işleniyor` : "Takılı iş yok",
  });
  for (const job of getJobHealth()) {
    const staleMs = job.intervalMs ? job.intervalMs * 2 + 5 * 60 * 1000 : null;
    let status = "ok";
    if (!job.enabled) status = "off";
    else if (job.lastError) status = "error";
    else if (!job.lastRunAt) status = "pending";
    else if (staleMs && now - job.lastRunAt > staleMs) status = "warning";
    checks.push({
      key: `job:${job.name}`,
      label: JOB_LABELS[job.name] ?? job.name,
      status,
      detail: !job.enabled
        ? "Kapalı"
        : job.lastError
          ? `Son çalışma hatalı: ${job.lastError}`
          : job.lastRunAt
            ? `Son çalışma ${new Date(job.lastRunAt).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" })}`
            : "Henüz çalışmadı",
    });
  }

  return {
    process: {
      uptimeSeconds: Math.round(process.uptime()),
      node: process.version,
      rssMb: Math.round(mem.rss / 1024 / 1024),
      heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
      env: process.env.NODE_ENV || "development",
    },
    database: { ok: dbOk, sizeBytes: dbSizeBytes, latencyMs: dbLatencyMs },
    backups: { last: lastBackup, lastFailed: lastFailedBackup, failedLast7Days: failedBackups7d, ageHours: backupAgeHours },
    queues: { dekontPending: pendingDekonts, dekontStuck: stuckDekonts },
    admin: { lockedAccounts: lockedAdmins, activeSessions: activeAdminSessions },
    config: MONITORED_ENV.map(([keys, label]) => ({
      key: keys.split("|")[0],
      label,
      configured: keys.split("|").some((k) => Boolean(process.env[k]?.trim())),
    })),
    checks,
  };
}

const JOB_LABELS = {
  dueMaintenance: "Otomatik aidat ve gecikme işi",
  activityAggregation: "Günlük aktiflik özeti",
  ticketRestrictionExpiry: "Talep kısıtı süresi dolanlar",
};

/** Yönetici sağlık puanı (0-100) ve bileşenleri; müşteri başarısı ekibi için. */
export async function getManagerHealthService(managerId) {
  const manager = await prisma.user.findFirst({
    where: { id: managerId, role: "MANAGER" },
    select: {
      id: true,
      createdAt: true,
      deletedAt: true,
      subscription: { select: { status: true, plan: true, platform: true, currentPeriodEnd: true } },
      sessions: { orderBy: { lastSeenAt: "desc" }, take: 1, select: { lastSeenAt: true } },
    },
  });
  if (!manager) throw new HttpError(404, "Yönetici bulunamadı.");

  const now = Date.now();
  const since90 = new Date(now - 90 * DAY);
  const buildingWhere = { building: { managerId } };
  const [apartmentCount, occupied, pendingDekonts, openTickets, collectionRow, paidRow, promos, auditEvents] = await Promise.all([
    prisma.apartment.count({ where: buildingWhere }),
    prisma.apartment.count({ where: { ...buildingWhere, resident: { isNot: null } } }),
    prisma.dekont.count({ where: { apartment: buildingWhere, status: { in: PENDING_DEKONT } } }),
    prisma.ticket.count({ where: { apartment: buildingWhere, status: { in: ["OPEN", "IN_PROGRESS"] } } }),
    prisma.due.aggregate({
      where: { apartment: { ...buildingWhere, resident: { isNot: null } }, dueDate: { gte: since90, lt: new Date() }, status: { not: "WAIVED" } },
      _sum: { amount: true },
    }),
    prisma.duePayment.aggregate({
      where: { due: { apartment: { ...buildingWhere, resident: { isNot: null } }, dueDate: { gte: since90, lt: new Date() }, status: { not: "WAIVED" } } },
      _sum: { amount: true },
    }),
    prisma.promoGrant.findMany({
      where: { userId: managerId },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: { id: true, type: true, plan: true, durationDays: true, reason: true, createdAt: true, grantedBy: { select: { name: true } } },
    }),
    prisma.adminAuditLog.findMany({
      where: { targetId: managerId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { id: true, action: true, createdAt: true, admin: { select: { name: true } } },
    }),
  ]);

  const expected = toCents(collectionRow._sum.amount ?? 0);
  const collected = Math.min(toCents(paidRow._sum.amount ?? 0), expected || Infinity);
  const collectionRate = expected ? Math.round((collected / expected) * 100) : null;
  const lastSeenAt = manager.sessions[0]?.lastSeenAt ?? null;
  const daysSinceSeen = lastSeenAt ? Math.floor((now - lastSeenAt) / DAY) : null;
  const occupancy = apartmentCount ? Math.round((occupied / apartmentCount) * 100) : 0;
  const sub = manager.subscription;
  const subDaysLeft = sub?.currentPeriodEnd ? Math.ceil((sub.currentPeriodEnd - now) / DAY) : null;

  // Bileşenler (toplam 100): aktiflik 35, tahsilat 25, doluluk 20, abonelik 20.
  const activityScore = daysSinceSeen === null ? 0 : daysSinceSeen <= 3 ? 35 : daysSinceSeen <= 14 ? 25 : daysSinceSeen <= 30 ? 10 : 0;
  const collectionScore = collectionRate === null ? 10 : Math.round((collectionRate / 100) * 25);
  const occupancyScore = Math.round((occupancy / 100) * 20);
  const subscriptionScore = sub?.status === "ACTIVE" ? (subDaysLeft !== null && subDaysLeft < 7 ? 12 : 20) : sub?.status === "TRIAL" ? 10 : 0;
  const score = activityScore + collectionScore + occupancyScore + subscriptionScore;

  const risks = [];
  if (daysSinceSeen === null || daysSinceSeen > 14) risks.push("Yönetici 14 günden uzun süredir uygulamayı açmadı.");
  if (collectionRate !== null && collectionRate < 60) risks.push("Son 90 günde tahsilat oranı %60'ın altında.");
  if (apartmentCount > 0 && occupancy < 30) risks.push("Dairelerin çoğunda sakin kayıtlı değil.");
  if (sub?.status === "ACTIVE" && subDaysLeft !== null && subDaysLeft < 7) risks.push(`Abonelik ${subDaysLeft} gün içinde bitiyor.`);
  if (!sub || ["EXPIRED", "CANCELLED"].includes(sub.status)) risks.push("Aktif aboneliği yok.");
  if (pendingDekonts > 5) risks.push(`${pendingDekonts} dekont inceleme bekliyor.`);

  const timeline = [
    { at: manager.createdAt, type: "signup", label: "Kayıt oldu" },
    ...(sub ? [{ at: sub.currentPeriodEnd, type: "subscription", label: `Abonelik dönemi ${sub.currentPeriodEnd > now ? "bitecek" : "bitti"}` }] : []),
    ...promos.map((p) => ({ at: p.createdAt, type: "promo", label: `Promosyon: ${p.type === "DISCOUNT_PERCENT" ? "indirim" : "ücretsiz süre"}${p.durationDays ? `, ${p.durationDays} gün` : ""}`, by: p.grantedBy?.name })),
    ...auditEvents.map((a) => ({ at: a.createdAt, type: "admin", label: a.action, by: a.admin?.name })),
  ].sort((a, b) => new Date(b.at) - new Date(a.at));

  return {
    score,
    level: score >= 70 ? "healthy" : score >= 40 ? "watch" : "risk",
    components: { activityScore, collectionScore, occupancyScore, subscriptionScore },
    lastSeenAt,
    daysSinceSeen,
    apartmentCount,
    occupiedApartments: occupied,
    occupancy,
    collectionRate90d: collectionRate,
    pendingDekonts,
    openTickets,
    subscription: sub ? { ...sub, daysLeft: subDaysLeft } : null,
    risks,
    timeline,
  };
}

function csvCell(value) {
  if (value === null || value === undefined) return "";
  let s = value instanceof Date ? value.toISOString() : String(value);
  // Excel formül enjeksiyonu: = + - @ ile başlayan hücre metin olarak işaretlenir. [NEW-6]
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",;\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function toCsv(header, rows) {
  // Excel (TR) uyumu: ; ayırıcı + UTF-8 BOM
  return "﻿" + [header.map((h) => h.label).join(";"), ...rows.map((r) => header.map((h) => csvCell(r[h.key])).join(";"))].join("\r\n");
}

const EXPORT_LIMIT = 5000;

/** CSV dışa aktarma; kişisel veriler maskelenir, işlem denetim kaydına yazılır. */
export async function exportCsvService(adminId, kind, ipAddress) {
  let header;
  let rows;
  if (kind === "managers") {
    const items = await prisma.user.findMany({
      where: { role: "MANAGER", deletedAt: null },
      orderBy: { createdAt: "desc" },
      take: EXPORT_LIMIT,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        subscription: { select: { status: true, plan: true, platform: true, currentPeriodEnd: true } },
        _count: { select: { managedBuildings: true } },
        managedBuildings: { take: 1, select: { city: true } },
      },
    });
    header = [
      { key: "id", label: "ID" },
      { key: "name", label: "Ad" },
      { key: "email", label: "E-posta (maskeli)" },
      { key: "phone", label: "Telefon (maskeli)" },
      { key: "city", label: "Şehir" },
      { key: "buildings", label: "Bina sayısı" },
      { key: "subStatus", label: "Abonelik durumu" },
      { key: "plan", label: "Plan" },
      { key: "platform", label: "Platform" },
      { key: "periodEnd", label: "Dönem sonu" },
      { key: "createdAt", label: "Kayıt tarihi" },
    ];
    rows = items.map((u) => ({
      id: u.id,
      name: u.name,
      email: maskEmail(u.email),
      phone: maskPhone(u.phone),
      city: u.managedBuildings[0]?.city ?? "",
      buildings: u._count.managedBuildings,
      subStatus: u.subscription?.status ?? "",
      plan: u.subscription?.plan ?? "",
      platform: u.subscription?.platform ?? "",
      periodEnd: u.subscription?.currentPeriodEnd ?? "",
      createdAt: u.createdAt,
    }));
  } else if (kind === "subscriptions") {
    const items = await prisma.subscription.findMany({
      orderBy: { currentPeriodEnd: "asc" },
      take: EXPORT_LIMIT,
      select: {
        status: true,
        plan: true,
        platform: true,
        currentPeriodStart: true,
        currentPeriodEnd: true,
        createdAt: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });
    header = [
      { key: "userId", label: "Kullanıcı ID" },
      { key: "name", label: "Ad" },
      { key: "email", label: "E-posta (maskeli)" },
      { key: "status", label: "Durum" },
      { key: "plan", label: "Plan" },
      { key: "platform", label: "Platform" },
      { key: "start", label: "Dönem başı" },
      { key: "end", label: "Dönem sonu" },
      { key: "createdAt", label: "Oluşturma" },
    ];
    rows = items.map((s) => ({
      userId: s.user?.id,
      name: s.user?.name,
      email: maskEmail(s.user?.email),
      status: s.status,
      plan: s.plan,
      platform: s.platform,
      start: s.currentPeriodStart,
      end: s.currentPeriodEnd,
      createdAt: s.createdAt,
    }));
  } else if (kind === "audit") {
    const items = await prisma.adminAuditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: EXPORT_LIMIT,
      select: { createdAt: true, action: true, targetType: true, targetId: true, ipAddress: true, admin: { select: { name: true } } },
    });
    header = [
      { key: "createdAt", label: "Zaman" },
      { key: "admin", label: "Ekip üyesi" },
      { key: "action", label: "İşlem" },
      { key: "targetType", label: "Hedef türü" },
      { key: "targetId", label: "Hedef ID" },
      { key: "ipAddress", label: "IP" },
    ];
    rows = items.map((a) => ({ ...a, admin: a.admin?.name ?? "" }));
  } else {
    throw new HttpError(400, "Geçerli bir dışa aktarma türü seçin.");
  }

  await writeAdminAuditLog({ adminId, action: "DATA_EXPORT", targetType: "Export", metadata: { kind, rows: rows.length }, ipAddress });
  const date = new Date().toISOString().slice(0, 10);
  return { filename: `aidatpanel-${kind}-${date}.csv`, rowCount: rows.length, csv: toCsv(header, rows) };
}
