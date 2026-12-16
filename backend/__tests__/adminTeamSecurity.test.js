import { jest } from "@jest/globals";
import bcrypt from "bcryptjs";

process.env.ADMIN_JWT_SECRET = "test_admin_jwt_secret_minimum_32_chars_ok";

const auditCalls = [];

jest.unstable_mockModule("../src/services/admin/adminAuditService.js", () => ({
  writeAdminAuditLog: async (entry) => {
    auditCalls.push(entry);
  },
  listAdminAuditLogs: async () => ({ items: [] }),
}));

jest.unstable_mockModule("../src/services/email/resendEmail.js", () => ({
  sendResendEmail: async () => ({ ok: false, skipped: true }),
}));

const prismaMock = {
  adminUser: {
    findFirst: jest.fn(),
    findUnique: jest.fn(),
    findMany: jest.fn(),
    update: jest.fn(),
    create: jest.fn(),
    count: jest.fn(),
  },
  adminSession: {
    create: jest.fn(),
    findFirst: jest.fn(),
    findMany: jest.fn(),
    update: jest.fn(),
    updateMany: jest.fn(),
    groupBy: jest.fn(),
  },
  adminInvite: {
    create: jest.fn(),
    findUnique: jest.fn(),
    findMany: jest.fn(),
    updateMany: jest.fn(),
  },
};
prismaMock.$transaction = jest.fn(async (fn) => fn(prismaMock));

jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: prismaMock }));

const { base32Encode, base32Decode, hotp, totpAt, verifyTotp } = await import("../src/utils/totp.js");
const { encryptSecret, decryptSecret, sha256 } = await import("../src/utils/adminCrypto.js");
const { hasPermission, permissionsForRole, PERMISSIONS } = await import("../src/constants/adminPermissions.js");
const auth = await import("../src/services/admin/adminAuthService.js");
const team = await import("../src/services/admin/adminTeamService.js");
const { generateAdminRefreshToken } = await import("../src/utils/adminTokens.js");
const { maskPiiDeep } = await import("../src/middlewares/adminAuthMiddleware.js");

function resetMocks() {
  auditCalls.length = 0;
  for (const model of Object.values(prismaMock)) {
    if (typeof model === "object") for (const fn of Object.values(model)) fn.mockReset?.();
  }
  prismaMock.$transaction.mockImplementation(async (fn) => fn(prismaMock));
  prismaMock.adminSession.create.mockImplementation(async ({ data }) => ({ id: "sess-1", ...data }));
  prismaMock.adminSession.updateMany.mockResolvedValue({ count: 1 });
}

describe("TOTP (RFC 6238)", () => {
  // RFC 6238 Ek B: anahtar "12345678901234567890" (ASCII), SHA-1, 8 hane
  const rfcSecret = base32Encode(Buffer.from("12345678901234567890"));
  test.each([
    [59, "94287082"],
    [1111111109, "07081804"],
    [1234567890, "89005924"],
    [2000000000, "69279037"],
  ])("t=%i → %s", (t, expected) => {
    expect(totpAt(rfcSecret, t * 1000, { digits: 8 })).toBe(expected);
  });

  test("base32 gidiş-dönüş", () => {
    const buf = Buffer.from("merhaba dünya");
    expect(base32Decode(base32Encode(buf)).equals(buf)).toBe(true);
  });

  test("RFC 4226 HOTP vektörü", () => {
    expect(hotp(Buffer.from("12345678901234567890"), 0)).toBe("755224");
    expect(hotp(Buffer.from("12345678901234567890"), 9)).toBe("520489");
  });

  test("±1 adım tolerans, 2 adım dışı reddedilir", () => {
    const now = 1_700_000_000_000;
    const code = totpAt(rfcSecret, now - 30_000);
    expect(verifyTotp(rfcSecret, code, { timeMs: now })).not.toBeNull();
    const old = totpAt(rfcSecret, now - 90_000);
    expect(verifyTotp(rfcSecret, old, { timeMs: now })).toBeNull();
    expect(verifyTotp(rfcSecret, "12ab56", { timeMs: now })).toBeNull();
  });
});

describe("adminCrypto", () => {
  test("şifreleme gidiş-dönüş ve kurcalama tespiti", () => {
    const enc = encryptSecret("JBSWY3DPEHPK3PXP");
    expect(enc).not.toContain("JBSWY3DPEHPK3PXP");
    expect(decryptSecret(enc)).toBe("JBSWY3DPEHPK3PXP");
    const parts = enc.split(":");
    parts[3] = Buffer.from("bozuk").toString("base64url");
    expect(() => decryptSecret(parts.join(":"))).toThrow();
  });
});

describe("rol izinleri", () => {
  test("Süper Admin her şeyi yapar", () => {
    for (const p of Object.values(PERMISSIONS)) expect(hasPermission("SUPER_ADMIN", p)).toBe(true);
  });
  test("Operasyon: ekip, yedek ve KVKK kapatma yok", () => {
    expect(hasPermission("OPERATIONS", PERMISSIONS.TEAM_MANAGE)).toBe(false);
    expect(hasPermission("OPERATIONS", PERMISSIONS.BACKUPS_MANAGE)).toBe(false);
    expect(hasPermission("OPERATIONS", PERMISSIONS.USERS_CLOSE)).toBe(false);
    expect(hasPermission("OPERATIONS", PERMISSIONS.NOTIFICATIONS_BROADCAST)).toBe(true);
  });
  test("Destek: grant var, yayın yok", () => {
    expect(hasPermission("SUPPORT", PERMISSIONS.SUBSCRIPTIONS_GRANT)).toBe(true);
    expect(hasPermission("SUPPORT", PERMISSIONS.NOTIFICATIONS_BROADCAST)).toBe(false);
  });
  test("Salt okunur: hiçbir yazma izni ve PII yok", () => {
    const perms = permissionsForRole("VIEWER");
    expect(perms).not.toContain(PERMISSIONS.CUSTOMERS_PII);
    expect(perms.every((p) => p.endsWith(".view"))).toBe(true);
  });
  test("bilinmeyen rol hiçbir izne sahip değil", () => {
    expect(permissionsForRole("HACKER")).toEqual([]);
  });
});

describe("maskPiiDeep", () => {
  test("iç içe e-posta/telefon/IBAN maskelenir", () => {
    const out = maskPiiDeep({ items: [{ name: "Ali", email: "ali@ornek.com", phone: "5551234567", building: { iban: "TR120006200000000000000001" } }] });
    expect(out.items[0].email).not.toBe("ali@ornek.com");
    expect(out.items[0].phone).toContain("***");
    expect(out.items[0].building.iban).toMatch(/^TR12 \*{4}/);
    expect(out.items[0].name).toBe("Ali");
  });
});

describe("adminLoginService", () => {
  let admin;
  beforeEach(async () => {
    resetMocks();
    admin = {
      id: "a1",
      email: "ops@aidatpanel.com",
      name: "Ops",
      role: "OPERATIONS",
      isActive: true,
      passwordHash: await bcrypt.hash("DogruSifre123", 4),
      failedLoginCount: 0,
      lockedUntil: null,
      totpEnabledAt: null,
      totpSecret: null,
      totpRecoveryCodes: [],
    };
  });

  test("doğru şifre → oturum ve belirteçler", async () => {
    prismaMock.adminUser.findFirst.mockResolvedValue(admin);
    prismaMock.adminUser.update.mockResolvedValue(admin);
    const res = await auth.adminLoginService({ email: "OPS@aidatpanel.com", password: "DogruSifre123" });
    expect(res.stage).toBe("done");
    expect(res.accessToken).toBeTruthy();
    expect(res.admin.permissions).toContain("dashboard.view");
    expect(prismaMock.adminSession.create).toHaveBeenCalled();
  });

  test("5. hatalı denemede hesap kilitlenir (yanıt genel 401 kalır)", async () => {
    prismaMock.adminUser.findFirst.mockResolvedValue({ ...admin, failedLoginCount: 4 });
    prismaMock.adminUser.update.mockResolvedValueOnce({ failedLoginCount: 5 });
    await expect(auth.adminLoginService({ email: admin.email, password: "yanlis" })).rejects.toMatchObject({ statusCode: 401 });
    expect(prismaMock.adminUser.update.mock.calls[0][0].data.failedLoginCount).toEqual({ increment: 1 });
    const data = prismaMock.adminUser.update.mock.calls[1][0].data;
    expect(data.lockedUntil).toBeInstanceOf(Date);
    expect(auditCalls.some((c) => c.action === "ADMIN_LOCKED")).toBe(true);
  });

  test("kilitliyken doğru şifre de reddedilir", async () => {
    prismaMock.adminUser.findFirst.mockResolvedValue({ ...admin, lockedUntil: new Date(Date.now() + 60_000) });
    await expect(auth.adminLoginService({ email: admin.email, password: "DogruSifre123" })).rejects.toMatchObject({ statusCode: 401 });
  });

  test("olmayan e-posta ve kilitli hesap aynı yanıtı alır (hesap varlığı anlaşılmaz)", async () => {
    prismaMock.adminUser.findFirst.mockResolvedValue(null);
    const missing = await auth.adminLoginService({ email: "yok@x.com", password: "x" }).catch((e) => e);
    prismaMock.adminUser.findFirst.mockResolvedValue({ ...admin, lockedUntil: new Date(Date.now() + 60_000) });
    const locked = await auth.adminLoginService({ email: admin.email, password: "x" }).catch((e) => e);
    expect(missing).toMatchObject({ statusCode: 401 });
    expect(locked.statusCode).toBe(missing.statusCode);
    expect(locked.message).toBe(missing.message);
  });

  test("TOTP açıksa ara adım döner, doğru kodla giriş tamamlanır", async () => {
    const secret = base32Encode(Buffer.from("01234567890123456789"));
    const withTotp = { ...admin, totpEnabledAt: new Date(), totpSecret: encryptSecret(secret) };
    prismaMock.adminUser.findFirst.mockResolvedValue(withTotp);
    prismaMock.adminUser.update.mockResolvedValue(withTotp);
    const step1 = await auth.adminLoginService({ email: admin.email, password: "DogruSifre123" });
    expect(step1.stage).toBe("totp");
    const code = totpAt(secret, Date.now());
    const step2 = await auth.adminLoginTotpService({ challengeToken: step1.challengeToken, code });
    expect(step2.stage).toBe("done");
    // Aynı kod ikinci kez kullanılamaz [NEW-5]
    await expect(auth.adminLoginTotpService({ challengeToken: step1.challengeToken, code })).rejects.toMatchObject({ statusCode: 401 });
  });

  test("kurtarma kodu tek kullanımlıktır", async () => {
    const code = "ABCDE-FGHJK";
    const withTotp = {
      ...admin,
      totpEnabledAt: new Date(),
      totpSecret: encryptSecret("JBSWY3DPEHPK3PXP"),
      totpRecoveryCodes: [sha256("ABCDEFGHJK")],
    };
    prismaMock.adminUser.findFirst.mockResolvedValue(withTotp);
    prismaMock.adminUser.update.mockResolvedValue(withTotp);
    const step1 = await auth.adminLoginService({ email: admin.email, password: "DogruSifre123" });
    await auth.adminLoginTotpService({ challengeToken: step1.challengeToken, recoveryCode: code });
    expect(prismaMock.adminUser.update.mock.calls[0][0].data.totpRecoveryCodes).toEqual([]);
  });

  test("Süper Admin TOTP kurmadıysa requiresTotpSetup döner", async () => {
    prismaMock.adminUser.findFirst.mockResolvedValue({ ...admin, role: "SUPER_ADMIN" });
    const res = await auth.adminLoginService({ email: admin.email, password: "DogruSifre123" });
    expect(res.admin.requiresTotpSetup).toBe(true);
  });
});

describe("adminRefreshService", () => {
  beforeEach(resetMocks);
  const adminRow = { id: "a1", role: "SUPPORT", isActive: true, email: "s@x.com", name: "S", totpEnabledAt: null };

  test("geçerli jti ile döner ve yeni jti yazılır", async () => {
    const token = generateAdminRefreshToken({ id: "a1" }, "sess-1", "jti-1");
    prismaMock.adminSession.findFirst.mockResolvedValue({
      id: "sess-1",
      adminId: "a1",
      refreshHash: sha256("jti-1"),
      revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
      admin: adminRow,
    });
    const res = await auth.adminRefreshService(token);
    expect(res.accessToken).toBeTruthy();
    const call = prismaMock.adminSession.updateMany.mock.calls[0][0];
    expect(call.where.refreshHash).toBe(sha256("jti-1"));
    expect(call.data.refreshHash).not.toBe(sha256("jti-1"));
  });

  test("eşzamanlı ikinci yenileme 409 alır, oturum kapanmaz [NEW-3]", async () => {
    const token = generateAdminRefreshToken({ id: "a1" }, "sess-1", "jti-1");
    prismaMock.adminSession.findFirst.mockResolvedValue({
      id: "sess-1", adminId: "a1", refreshHash: sha256("jti-1"), revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000), lastUsedAt: new Date(), admin: adminRow,
    });
    prismaMock.adminSession.updateMany.mockResolvedValue({ count: 0 });
    await expect(auth.adminRefreshService(token)).rejects.toMatchObject({ statusCode: 409 });
    expect(prismaMock.adminSession.update).not.toHaveBeenCalled();
  });

  test("az önce dönmüş eski belirteç (yarış) oturumu kapatmaz", async () => {
    const token = generateAdminRefreshToken({ id: "a1" }, "sess-1", "jti-eski");
    prismaMock.adminSession.findFirst.mockResolvedValue({
      id: "sess-1", adminId: "a1", refreshHash: sha256("jti-yeni"), revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000), lastUsedAt: new Date(), admin: adminRow,
    });
    await expect(auth.adminRefreshService(token)).rejects.toMatchObject({ statusCode: 409 });
    expect(prismaMock.adminSession.update).not.toHaveBeenCalled();
  });

  test("eski jti tekrar kullanılırsa oturum iptal edilir", async () => {
    const token = generateAdminRefreshToken({ id: "a1" }, "sess-1", "jti-eski");
    prismaMock.adminSession.findFirst.mockResolvedValue({
      id: "sess-1",
      adminId: "a1",
      refreshHash: sha256("jti-yeni"),
      revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
      lastUsedAt: new Date(Date.now() - 5 * 60_000),
      admin: adminRow,
    });
    await expect(auth.adminRefreshService(token)).rejects.toMatchObject({ statusCode: 401 });
    expect(prismaMock.adminSession.update.mock.calls[0][0].data.revokedAt).toBeInstanceOf(Date);
  });

  test("sid içermeyen eski belirteç reddedilir", async () => {
    const token = generateAdminRefreshToken({ id: "a1" });
    await expect(auth.adminRefreshService(token)).rejects.toMatchObject({ statusCode: 401 });
  });
});

describe("ekip yönetimi", () => {
  beforeEach(resetMocks);

  test("davet yalnızca bir kez kullanılabilir", async () => {
    prismaMock.adminInvite.findUnique.mockResolvedValue({
      id: "inv1",
      email: "yeni@x.com",
      role: "SUPPORT",
      invitedById: "a1",
      targetAdminId: null,
      acceptedAt: null,
      revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
    });
    prismaMock.adminInvite.updateMany.mockResolvedValue({ count: 0 });
    await expect(team.acceptInviteService({ token: "t".repeat(30), password: "CokGucluSifre1" })).rejects.toMatchObject({ statusCode: 410 });
  });

  test("süresi dolmuş davet reddedilir", async () => {
    prismaMock.adminInvite.findUnique.mockResolvedValue({
      id: "inv1",
      acceptedAt: null,
      revokedAt: null,
      expiresAt: new Date(Date.now() - 1000),
    });
    await expect(team.getInviteByTokenService("x".repeat(30))).rejects.toMatchObject({ statusCode: 410 });
  });

  test("geçerli davet hesap açar ve oturum başlatır", async () => {
    prismaMock.adminInvite.findUnique.mockResolvedValue({
      id: "inv1",
      email: "yeni@x.com",
      name: "Yeni Üye",
      role: "VIEWER",
      invitedById: "a1",
      targetAdminId: null,
      acceptedAt: null,
      revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
    });
    prismaMock.adminInvite.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.adminUser.findFirst.mockResolvedValue(null);
    prismaMock.adminUser.create.mockImplementation(async ({ data }) => ({ id: "a2", isActive: true, ...data }));
    const res = await team.acceptInviteService({ token: "t".repeat(30), password: "CokGucluSifre1" });
    expect(res.admin.role).toBe("VIEWER");
    expect(res.accessToken).toBeTruthy();
    expect(auditCalls.some((c) => c.action === "ADMIN_INVITE_ACCEPTED")).toBe(true);
  });

  test("TOTP açık üyede şifre bağlantısı oturum açmaz [NEW-2]", async () => {
    prismaMock.adminInvite.findUnique.mockResolvedValue({
      id: "i2", email: "s@x.com", role: "SUPPORT", invitedById: "a1", targetAdminId: "a3",
      acceptedAt: null, revokedAt: null, expiresAt: new Date(Date.now() + 60_000),
    });
    prismaMock.adminInvite.updateMany.mockResolvedValue({ count: 1 });
    const target = { id: "a3", email: "s@x.com", name: "S", role: "SUPER_ADMIN", isActive: true, totpEnabledAt: new Date() };
    prismaMock.adminUser.findFirst.mockResolvedValue(target);
    prismaMock.adminUser.update.mockResolvedValue(target);
    const res = await team.acceptInviteService({ token: "t".repeat(30), password: "CokGucluSifre1" });
    expect(res.passwordSetOnly).toBe(true);
    expect(res.accessToken).toBeUndefined();
    expect(prismaMock.adminSession.create).not.toHaveBeenCalled();
  });

  test("son aktif Süper Admin düşürülemez", async () => {
    prismaMock.adminUser.findUnique.mockResolvedValue({ id: "a2", role: "SUPER_ADMIN", isActive: true });
    prismaMock.adminUser.count.mockResolvedValue(0);
    await expect(team.updateMemberService("a1", "a2", { role: "SUPPORT" })).rejects.toMatchObject({ statusCode: 409 });
  });

  test("kendi rolünü değiştiremez", async () => {
    prismaMock.adminUser.findUnique.mockResolvedValue({ id: "a1", role: "SUPER_ADMIN", isActive: true });
    await expect(team.updateMemberService("a1", "a1", { isActive: false })).rejects.toMatchObject({ statusCode: 400 });
  });

  test("rol değişince üyenin oturumları kapanır", async () => {
    prismaMock.adminUser.findUnique.mockResolvedValue({ id: "a2", role: "SUPPORT", isActive: true });
    prismaMock.adminUser.update.mockResolvedValue({});
    prismaMock.adminSession.updateMany.mockResolvedValue({ count: 2 });
    const res = await team.updateMemberService("a1", "a2", { role: "OPERATIONS" });
    expect(res.revokedSessions).toBe(2);
  });

  test("var olan e-postaya davet gönderilemez", async () => {
    prismaMock.adminUser.findFirst.mockResolvedValue({ id: "a3" });
    await expect(team.createInviteService("a1", { email: "var@x.com", role: "SUPPORT" })).rejects.toMatchObject({ statusCode: 409 });
  });

  test("davet bağlantısı döner, belirteç düz kaydedilmez", async () => {
    prismaMock.adminUser.findFirst.mockResolvedValue(null);
    prismaMock.adminInvite.updateMany.mockResolvedValue({ count: 0 });
    prismaMock.adminInvite.create.mockImplementation(async ({ data }) => ({ id: "inv9", ...data }));
    const res = await team.createInviteService("a1", { email: "yeni@x.com", role: "SUPPORT" });
    const token = res.link.split("/").pop();
    expect(prismaMock.adminInvite.create.mock.calls[0][0].data.tokenHash).toBe(sha256(token));
    expect(res.emailSent).toBe(false);
  });
});
