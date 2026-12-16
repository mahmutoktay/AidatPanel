import { jest } from "@jest/globals";

const audit = [];
jest.unstable_mockModule("../src/services/admin/adminAuditService.js", () => ({
  writeAdminAuditLog: async (e) => audit.push(e),
}));
const prismaMock = {
  adminAuditLog: { findMany: jest.fn() },
  user: { findMany: jest.fn() },
};
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: prismaMock }));

const { planMonthlyPrices, exportCsvService } = await import("../src/services/admin/adminOverviewService.js");
const { recordJobRun, registerJob, getJobHealth } = await import("../src/jobs/jobHealth.js");

describe("planMonthlyPrices", () => {
  afterEach(() => delete process.env.ADMIN_PLAN_PRICES_TRY);
  test("yıllık plan aylığa bölünür", () => {
    expect(planMonthlyPrices().annual).toBeCloseTo(799 / 12);
    expect(planMonthlyPrices().monthly).toBe(99);
  });
  test("env ile değiştirilebilir, bozuk JSON varsayılana döner", () => {
    process.env.ADMIN_PLAN_PRICES_TRY = '{"business_monthly":199}';
    expect(planMonthlyPrices().business_monthly).toBe(199);
    process.env.ADMIN_PLAN_PRICES_TRY = "{bozuk";
    expect(planMonthlyPrices().business_monthly).toBe(99);
  });
});

describe("exportCsvService", () => {
  test("denetim kaydı CSV: BOM, ; ayırıcı, tırnak kaçışı, audit yazılır", async () => {
    prismaMock.adminAuditLog.findMany.mockResolvedValue([
      { createdAt: new Date("2026-12-01T10:00:00Z"), action: "USER_VIEW", targetType: "User", targetId: "u1", ipAddress: "1.2.3.4", admin: { name: 'Ali "Ops"; Yılmaz' } },
    ]);
    const res = await exportCsvService("a1", "audit", "9.9.9.9");
    expect(res.csv.startsWith("﻿")).toBe(true);
    expect(res.csv).toContain('"Ali ""Ops""; Yılmaz"');
  });
  test("formülle başlayan hücre metne çevrilir [NEW-6]", async () => {
    prismaMock.adminAuditLog.findMany.mockResolvedValue([
      { createdAt: new Date("2026-12-01T10:00:00Z"), action: "USER_VIEW", targetType: "User", targetId: "u1", ipAddress: "1.2.3.4", admin: { name: "=HYPERLINK(\"http://x\")" } },
    ]);
    const res = await exportCsvService("a1", "audit", "9.9.9.9");
    expect(res.csv).toContain(`"'=HYPERLINK(""http://x"")"`);
    expect(res.rowCount).toBe(1);
    expect(audit.at(-1)).toMatchObject({ action: "DATA_EXPORT", metadata: { kind: "audit", rows: 1 } });
  });
  test("yönetici dışa aktarmada e-posta maskelenir", async () => {
    prismaMock.user.findMany.mockResolvedValue([
      { id: "u1", name: "Ayşe", email: "ayse@ornek.com", phone: "5551234567", createdAt: new Date(), subscription: null, _count: { managedBuildings: 2 }, managedBuildings: [{ city: "İzmir" }] },
    ]);
    const res = await exportCsvService("a1", "managers");
    expect(res.csv).not.toContain("ayse@ornek.com");
    expect(res.csv).toContain("İzmir");
  });
  test("bilinmeyen tür 400", async () => {
    await expect(exportCsvService("a1", "x")).rejects.toMatchObject({ statusCode: 400 });
  });
});

describe("jobHealth", () => {
  test("son çalışma ve hata kaydedilir", () => {
    registerJob("t", { enabled: true, intervalMs: 1000 });
    recordJobRun("t", { ok: false, error: "patladı" });
    const job = getJobHealth().find((j) => j.name === "t");
    expect(job.lastError).toBe("patladı");
    recordJobRun("t", { ok: true });
    expect(getJobHealth().find((j) => j.name === "t").lastError).toBeNull();
  });
});
