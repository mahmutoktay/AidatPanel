import { jest } from "@jest/globals";

const tx = {
  ticketCreationRestriction: { updateMany: jest.fn() },
  ticketRestrictionAuditLog: { create: jest.fn() },
};
const db = {
  ticketCreationRestriction: { findFirst: jest.fn(), findMany: jest.fn() },
  $transaction: jest.fn(),
};
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
jest.unstable_mockModule("../src/utils/access.js", () => ({
  assertManagerOwnsBuilding: jest.fn(),
}));

const createForUsers = jest.fn();
jest.unstable_mockModule("../src/services/notificationService.js", () => ({ createForUsers }));
const svc = await import("../src/services/ticketModerationService.js");

beforeEach(() => {
  // jest.config: resetMocks=true, uygulamalar her testten önce yeniden kurulmalı
  db.$transaction.mockImplementation(async (fn) => fn(tx));
});

describe("assertCanCreateTicket [TST-05]", () => {
  test("aktif kısıt varsa 403", async () => {
    db.ticketCreationRestriction.findFirst.mockResolvedValue({ id: "r1" });
    await expect(svc.assertCanCreateTicket("u1")).rejects.toMatchObject({ statusCode: 403 });
  });

  test("kısıt yoksa geçer; sorgu yalnız kaldırılmamış ve süresi dolmamış kayıtlara bakar", async () => {
    db.ticketCreationRestriction.findFirst.mockResolvedValue(null);
    await expect(svc.assertCanCreateTicket("u1")).resolves.toBeUndefined();
    const where = db.ticketCreationRestriction.findFirst.mock.calls[0][0].where;
    expect(where).toMatchObject({ userId: "u1", liftedAt: null });
    expect(where.expiresAt.gt).toBeInstanceOf(Date);
  });
});

describe("processExpiredTicketRestrictions [TST-05]", () => {
  const row = (id) => ({
    id,
    userId: "u1",
    managerId: "m1",
    buildingId: "b1",
    reason: "r",
    expiresAt: new Date("2026-12-01T00:00:00Z"),
  });

  test("süresi dolanlar kaldırılır (liftedAt = expiresAt) ve EXPIRED audit yazılır", async () => {
    db.ticketCreationRestriction.findMany.mockResolvedValue([row("a"), row("b")]);
    tx.ticketCreationRestriction.updateMany.mockResolvedValue({ count: 1 });

    const out = await svc.processExpiredTicketRestrictions();

    expect(out).toEqual({ processed: 2 });
    expect(tx.ticketCreationRestriction.updateMany).toHaveBeenCalledWith({
      where: { id: "a", liftedAt: null },
      data: { liftedAt: new Date("2026-12-01T00:00:00Z") },
    });
    expect(tx.ticketRestrictionAuditLog.create).toHaveBeenCalledTimes(2);
    expect(tx.ticketRestrictionAuditLog.create.mock.calls[0][0].data.action).toBe("EXPIRED");
  });

  test("yönetici arada kaldırdıysa (count 0) çift audit yazılmaz", async () => {
    db.ticketCreationRestriction.findMany.mockResolvedValue([row("a")]);
    tx.ticketCreationRestriction.updateMany.mockResolvedValue({ count: 0 });
    expect(await svc.processExpiredTicketRestrictions()).toEqual({ processed: 0 });
    expect(tx.ticketRestrictionAuditLog.create).not.toHaveBeenCalled();
  });

  test("sorgu yalnız kaldırılmamış ve süresi dolmuş kayıtları ister", async () => {
    db.ticketCreationRestriction.findMany.mockResolvedValue([]);
    await svc.processExpiredTicketRestrictions();
    const where = db.ticketCreationRestriction.findMany.mock.calls[0][0].where;
    expect(where.liftedAt).toBeNull();
    expect(where.expiresAt.lte).toBeInstanceOf(Date);
  });
});

describe("restrictTicketCreationService [ARC-08]", () => {
  test("kısıt uygulanınca sakine bildirim gider; bildirim hatası kısıtı bozmaz", async () => {
    db.apartment = { findUnique: jest.fn() };
    db.ticket = { findFirst: jest.fn() };
    db.apartment.findUnique.mockResolvedValue({
      id: "a1",
      resident: { id: "u1", deletedAt: null },
      building: { id: "b1", managerId: "m1" },
    });
    db.ticket.findFirst.mockResolvedValue({ id: "t1", title: "Ses", description: "Gürültü" });
    tx.ticketCreationRestriction.findFirst = jest.fn().mockResolvedValue(null);
    tx.ticketCreationRestriction.create = jest.fn();
    db.ticketCreationRestriction.findFirst.mockResolvedValue(null);
    createForUsers.mockRejectedValue(new Error("fcm down"));

    await svc.restrictTicketCreationService("a1", "m1", { ticketId: "t1", note: "Tekrarlayan uygunsuz dil" });

    expect(tx.ticketCreationRestriction.create).toHaveBeenCalled();
    expect(createForUsers).toHaveBeenCalledWith(["u1"], expect.objectContaining({ code: "ticket_restricted_resident" }));
  });
});
