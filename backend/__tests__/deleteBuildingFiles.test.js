import { jest } from "@jest/globals";

const tx = new Proxy({}, { get: () => new Proxy({}, { get: () => jest.fn().mockResolvedValue({ count: 0 }) }) });
const db = { $transaction: jest.fn() };
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
jest.unstable_mockModule("../src/utils/access.js", () => ({ assertManagerOwnsBuilding: jest.fn() }));
jest.unstable_mockModule("../src/services/buildingQuotaService.js", () => ({ assertCanAddBuilding: jest.fn() }));
jest.unstable_mockModule("../src/services/buildingConfigService.js", () => ({ enrichBuildingWithEffective: jest.fn() }));
const collectBuildingFiles = jest.fn();
const removeBuildingFiles = jest.fn();
jest.unstable_mockModule("../src/services/buildingFileCleanupService.js", () => ({
  collectBuildingFiles,
  removeBuildingFiles,
}));

const { deleteBuildingService } = await import("../src/services/buildingService.js");

const files = { storedPaths: ["a"], ticketAttachments: ["b"] };

beforeEach(() => {
  collectBuildingFiles.mockResolvedValue(files);
  removeBuildingFiles.mockResolvedValue({ failed: 0 });
});

describe("deleteBuildingService dosya temizliği [ARC-22]", () => {
  test("transaction başarılıysa dosyalar commit sonrası silinir", async () => {
    const order = [];
    collectBuildingFiles.mockImplementation(async () => (order.push("collect"), files));
    db.$transaction.mockImplementation(async (fn) => {
      const r = await fn(tx);
      order.push("tx");
      return r;
    });
    removeBuildingFiles.mockImplementation(async () => (order.push("remove"), { failed: 0 }));

    await deleteBuildingService("b1", "m1");
    expect(order).toEqual(["collect", "tx", "remove"]);
    expect(removeBuildingFiles).toHaveBeenCalledWith("b1", files);
  });

  test("transaction başarısızsa dosyalar silinmez", async () => {
    db.$transaction.mockRejectedValue(new Error("fk"));
    await expect(deleteBuildingService("b1", "m1")).rejects.toThrow("fk");
    expect(removeBuildingFiles).not.toHaveBeenCalled();
  });
});
