import { jest } from "@jest/globals";

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    building: { findUnique: jest.fn() },
    apartment: { delete: jest.fn(), deleteMany: jest.fn() },
  },
}));
jest.unstable_mockModule("../src/services/admin/adminAuditService.js", () => ({
  writeAdminAuditLog: jest.fn(),
}));

const { prisma } = await import("../src/config/db.js");
const { getAdminUserDetailService } = await import(
  "../src/services/admin/adminUserService.js"
);
const { deleteApartmentService } = await import(
  "../src/services/apartmentService.js"
);

beforeEach(() => jest.clearAllMocks());

describe("admin user detail [SEC-02]", () => {
  test("never returns password hash, FCM token, Firebase uid or token version", async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: "u1",
      name: "Ayşe",
      passwordHash: "$2b$10$secret",
      fcmToken: "fcm-token",
      firebaseUid: "fb-uid",
      refreshTokenVersion: 3,
      sessions: [],
    });
    const user = await getAdminUserDetailService("admin-1", "u1", "127.0.0.1");
    expect(user.id).toBe("u1");
    expect(user).not.toHaveProperty("passwordHash");
    expect(user).not.toHaveProperty("fcmToken");
    expect(user).not.toHaveProperty("firebaseUid");
    expect(user).not.toHaveProperty("refreshTokenVersion");
  });
});

describe("apartment delete ownership [SEC-03]", () => {
  test("cannot delete an apartment that belongs to another building", async () => {
    prisma.building.findUnique.mockResolvedValue({ id: "own-b", managerId: "m1" });
    prisma.apartment.deleteMany.mockResolvedValue({ count: 0 });
    await expect(
      deleteApartmentService("foreign-apt", "own-b", "m1")
    ).rejects.toMatchObject({ statusCode: 404 });
    expect(prisma.apartment.delete).not.toHaveBeenCalled();
  });

  test("deletes only within the manager's building", async () => {
    prisma.building.findUnique.mockResolvedValue({ id: "own-b", managerId: "m1" });
    prisma.apartment.deleteMany.mockResolvedValue({ count: 1 });
    await deleteApartmentService("apt-1", "own-b", "m1");
    expect(prisma.apartment.deleteMany).toHaveBeenCalledWith({
      where: { id: "apt-1", buildingId: "own-b" },
    });
  });

  test("other manager's building is forbidden", async () => {
    prisma.building.findUnique.mockResolvedValue({ id: "b2", managerId: "m2" });
    await expect(
      deleteApartmentService("apt-1", "b2", "m1")
    ).rejects.toMatchObject({ statusCode: 403 });
  });
});
