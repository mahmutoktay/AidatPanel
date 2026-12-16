import { describe, expect, it } from "@jest/globals";
import { adminSchemas } from "../src/validators/adminSchemas.js";

// Sorgu dizesindeki sayılar Prisma'ya metin olarak gitmemeli (E2E'de bulundu: take "25").
describe("admin liste sorgu şemaları", () => {
  it.each(["listSubscriptions", "pageOnly", "listResidents", "listAuditLogs"])("%s page/limit sayıya çevrilir", (name) => {
    const parsed = adminSchemas[name].query.parse({ page: "2", limit: "25" });
    expect(parsed).toMatchObject({ page: 2, limit: 25 });
  });

  it("limit 100'ü geçemez", () => {
    expect(() => adminSchemas.pageOnly.query.parse({ limit: "500" })).toThrow();
  });

  it("abonelik filtresinde gün sayıya çevrilir", () => {
    expect(adminSchemas.listSubscriptions.query.parse({ expiringWithinDays: "7" }).expiringWithinDays).toBe(7);
  });
});
