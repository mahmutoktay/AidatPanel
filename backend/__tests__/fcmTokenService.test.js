import { jest } from "@jest/globals";

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: {
    user: { findFirst: jest.fn(), update: jest.fn(), updateMany: jest.fn() },
    $transaction: jest.fn((ops) => Promise.all(ops)),
  },
}));

const { prisma } = await import("../src/config/db.js");
const { saveFcmToken } = await import("../src/services/fcmTokenService.js");

test("a device token is removed from other accounts when saved [SEC-14]", async () => {
  prisma.user.findFirst.mockResolvedValue({ id: "u2" });
  await saveFcmToken("u2", "device-token");
  expect(prisma.user.updateMany).toHaveBeenCalledWith({
    where: { fcmToken: "device-token", id: { not: "u2" } },
    data: { fcmToken: null },
  });
  expect(prisma.user.update).toHaveBeenCalledWith({
    where: { id: "u2" },
    data: { fcmToken: "device-token" },
  });
});
