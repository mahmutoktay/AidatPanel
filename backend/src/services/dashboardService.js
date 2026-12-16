import { prisma } from "../config/db.js";
import { getIstanbulYearMonth } from "../utils/trDueDate.js";

const PENDING_DEKONT_STATUSES = ["RECEIVED", "PARSED", "MATCHING", "NEEDS_MANAGER_REVIEW"];

/**
 * Bir binanın bu aya ait dashboard sayaçları. Sahiplik kontrolü çağıranın işidir.
 * Ay/yıl sunucu saatine değil İstanbul takvimine göre belirlenir [ARC-18].
 * @param {string} buildingId
 * @param {Date} [now]
 */
export async function getBuildingDashboardCounts(buildingId, now = new Date()) {
  const { year: currentYear, month: currentMonth } = getIstanbulYearMonth(now);

  const [
    totalApartments,
    occupiedApartments,
    duesByStatus,
    expensesThisMonth,
    openTickets,
    pendingDekonts,
    collectedAgg,
  ] = await Promise.all([
    prisma.apartment.count({ where: { buildingId } }),
    prisma.apartment.count({ where: { buildingId, resident: { isNot: null } } }),
    prisma.due.groupBy({
      by: ["status"],
      where: { apartment: { buildingId }, month: currentMonth, year: currentYear },
      _count: true,
      _sum: { amount: true },
    }),
    prisma.expense.aggregate({
      where: { buildingId, targetMonth: currentMonth, targetYear: currentYear },
      _sum: { amount: true },
      _count: true,
    }),
    prisma.ticket.count({
      where: { apartment: { buildingId }, status: { in: ["OPEN", "IN_PROGRESS"] } },
    }),
    prisma.dekont.count({
      where: { buildingId, status: { in: PENDING_DEKONT_STATUSES } },
    }),
    // Tahsilat, aidat durumundan değil gerçek ödeme kayıtlarından (kısmi ödemeler dahil) [ARC-06]
    prisma.duePayment.aggregate({
      where: { due: { apartment: { buildingId }, month: currentMonth, year: currentYear } },
      _sum: { amount: true },
    }),
  ]);

  const dues = {};
  for (const group of duesByStatus) {
    dues[group.status] = {
      count: group._count,
      totalAmount: Number(group._sum.amount ?? 0),
    };
  }

  return {
    apartments: { total: totalApartments, occupied: occupiedApartments },
    dues,
    collectedAmount: Number(collectedAgg._sum.amount ?? 0),
    expenses: {
      total: Number(expensesThisMonth._sum.amount ?? 0),
      count: expensesThisMonth._count,
    },
    openTickets,
    pendingDekonts,
    period: { month: currentMonth, year: currentYear },
  };
}

/** Tek bina özeti: sayaçlar + yöneticinin okunmamış bildirimi. */
export async function getDashboardSummaryService(buildingId, managerId, now = new Date()) {
  const [counts, unreadNotifications] = await Promise.all([
    getBuildingDashboardCounts(buildingId, now),
    prisma.notification.count({ where: { userId: managerId, isRead: false } }),
  ]);
  return { ...counts, unreadNotifications };
}
