import { jest } from "@jest/globals";
import jwt from "jsonwebtoken";

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    userSession: { findFirst: jest.fn() },
  },
}));
const { prisma } = await import("../src/config/db.js");
const { verifyAccessTokenToUserId } = await import("../src/utils/verifyAccessToken.js");

const sign = (payload) => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5m" });

beforeEach(() => {
  jest.clearAllMocks();
  prisma.user.findUnique.mockResolvedValue({ deletedAt: null });
});

test("geçerli token ve aktif oturum → kullanıcı id [SEC-13]", async () => {
  prisma.userSession.findFirst.mockResolvedValue({ id: "s1" });
  expect(await verifyAccessTokenToUserId(sign({ id: "u1", sid: "s1" }))).toBe("u1");
  expect(prisma.userSession.findFirst).toHaveBeenCalledWith({
    where: { id: "s1", userId: "u1", revokedAt: null },
    select: { id: true },
  });
});

test("iptal edilmiş oturumun token'ı reddedilir [SEC-13]", async () => {
  prisma.userSession.findFirst.mockResolvedValue(null);
  expect(await verifyAccessTokenToUserId(sign({ id: "u1", sid: "s1" }))).toBeNull();
});

test("silinmiş hesap ve bozuk token reddedilir", async () => {
  prisma.user.findUnique.mockResolvedValue({ deletedAt: new Date() });
  expect(await verifyAccessTokenToUserId(sign({ id: "u1" }))).toBeNull();
  expect(await verifyAccessTokenToUserId("not-a-token-at-all")).toBeNull();
});

test("sid taşımayan eski token oturum sorgusu yapmadan kabul edilir", async () => {
  expect(await verifyAccessTokenToUserId(sign({ id: "u1" }))).toBe("u1");
  expect(prisma.userSession.findFirst).not.toHaveBeenCalled();
});
