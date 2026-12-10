import { jest } from "@jest/globals";

// One mock "client" serves as both prisma and the transaction handle.
const db = {
  dekont: { findUnique: jest.fn(), update: jest.fn(), updateMany: jest.fn() },
  due: { findUnique: jest.fn(), findMany: jest.fn(), update: jest.fn(), updateMany: jest.fn() },
  duePayment: { findFirst: jest.fn(), create: jest.fn(), aggregate: jest.fn() },
  dekontDueAllocation: { upsert: jest.fn(), update: jest.fn() },
  user: { findFirst: jest.fn() },
  $transaction: jest.fn((fn) => fn(db)),
};

jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
jest.unstable_mockModule("../src/services/notificationService.js", () => ({
  createForUsers: jest.fn(),
}));

const { applyDekontPayment } = await import("../src/services/dekontPaymentService.js");
const { updateDueStatusService } = await import("../src/services/dueService.js");
const { reviewDekont } = await import("../src/services/dekontService.js");

const due = {
  id: "due-1",
  apartmentId: "apt-1",
  amount: 1000,
  currency: "TRY",
  status: "PENDING",
  year: 2026,
  month: 11,
  payments: [],
  apartment: { id: "apt-1", buildingId: "b1", building: { managerId: "m1" } },
};

beforeEach(() => {
  jest.clearAllMocks();
  db.$transaction.mockImplementation((fn) => fn(db));
  db.dekont.findUnique.mockResolvedValue({
    id: "dk-1",
    status: "NEEDS_MANAGER_REVIEW",
    buildingId: "b1",
    apartmentId: "apt-1",
    parsedAmount: "1000",
    building: { managerId: "m1" },
    dueAllocations: [{ dueId: "due-1" }],
  });
  db.duePayment.findFirst.mockResolvedValue(null);
  db.due.findMany.mockResolvedValue([due]);
  db.due.findUnique.mockResolvedValue(due);
  db.due.updateMany.mockResolvedValue({ count: 1 });
  db.duePayment.aggregate.mockResolvedValue({ _sum: { amount: null } });
  db.duePayment.create.mockResolvedValue({ id: "pay-1" });
  db.dekont.update.mockResolvedValue({ id: "dk-1" });
  db.user.findFirst.mockResolvedValue({ id: "res-1" });
});

describe("dekont approval is applied once [ARC-03]", () => {
  test("claims the dekont with a status compare-and-set inside the transaction", async () => {
    db.dekont.updateMany.mockResolvedValue({ count: 1 });
    await applyDekontPayment({ dekontId: "dk-1", managerId: "m1" });
    expect(db.dekont.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: "dk-1", status: "NEEDS_MANAGER_REVIEW" },
      })
    );
    expect(db.duePayment.create).toHaveBeenCalledTimes(1);
  });

  test("a concurrent second approval gets 409 and writes no payment", async () => {
    db.dekont.updateMany.mockResolvedValue({ count: 0 });
    await expect(
      applyDekontPayment({ dekontId: "dk-1", managerId: "m1" })
    ).rejects.toMatchObject({ statusCode: 409 });
    expect(db.duePayment.create).not.toHaveBeenCalled();
  });

  test("a due paid meanwhile aborts the approval with 409", async () => {
    db.dekont.updateMany.mockResolvedValue({ count: 1 });
    db.due.updateMany.mockResolvedValue({ count: 0 });
    await expect(
      applyDekontPayment({ dekontId: "dk-1", managerId: "m1" })
    ).rejects.toMatchObject({ statusCode: 409 });
  });
});

describe("dekont allocation uses payments read after locking the due [ARC-03]", () => {
  test("another dekont paid 600 meanwhile: only the remaining 400 is applied", async () => {
    db.dekont.updateMany.mockResolvedValue({ count: 1 });
    db.due.findMany
      .mockResolvedValueOnce([due]) // read before the transaction
      .mockResolvedValueOnce([{ ...due, payments: [{ amount: 600 }] }]); // after lock
    db.due.update.mockResolvedValue({ ...due, status: "PAID" });
    await applyDekontPayment({ dekontId: "dk-1", managerId: "m1" });
    expect(db.duePayment.create).toHaveBeenCalledTimes(1);
    expect(db.duePayment.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ amount: 400 }) })
    );
    expect(db.due.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ status: "PAID" }) })
    );
    expect(db.dekont.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: "PAYMENT_APPLIED" }),
      })
    );
  });
});

describe("manual 'paid' is applied once [ARC-03]", () => {
  test("a concurrent status change gets 409 and writes no payment", async () => {
    db.due.updateMany.mockResolvedValue({ count: 0 });
    await expect(
      updateDueStatusService("due-1", "m1", { status: "PAID" })
    ).rejects.toMatchObject({ statusCode: 409 });
    expect(db.duePayment.create).not.toHaveBeenCalled();
  });

  test("payment amount uses the remaining amount read inside the transaction", async () => {
    db.duePayment.aggregate.mockResolvedValue({ _sum: { amount: "400" } });
    await updateDueStatusService("due-1", "m1", { status: "PAID" });
    expect(db.due.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: "due-1", status: "PENDING" } })
    );
    expect(db.duePayment.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ amount: 600 }) })
    );
  });
});

describe("dekont rejection does not overwrite a concurrent approval [ARC-03]", () => {
  test("409 when the status changed after it was read", async () => {
    db.dekont.updateMany.mockResolvedValue({ count: 0 });
    await expect(
      reviewDekont("dk-1", "m1", { decision: "REJECT", note: "okunmuyor" })
    ).rejects.toMatchObject({ statusCode: 409 });
    expect(db.dekont.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: "dk-1", status: "NEEDS_MANAGER_REVIEW" },
      })
    );
  });
});
