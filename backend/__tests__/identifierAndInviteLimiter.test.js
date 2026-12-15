import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";

process.env.IDENTIFIER_RATE_LIMIT_MAX = "2";
process.env.INVITE_ATTEMPT_RATE_LIMIT_MAX = "2";

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: { user: { findFirst: jest.fn() } },
}));

const { identifierLimiter, inviteAttemptLimiter } = await import(
  "../src/middlewares/rateLimitMiddleware.js"
);
const { prisma } = await import("../src/config/db.js");
const { checkIdentifierService } = await import("../src/services/authService.js");

function appWith(limiter) {
  const app = express();
  app.use(express.json());
  app.post("/x", limiter, (_req, res) => res.json({ success: true }));
  return app;
}

describe("IP bazlı limitler başarılı istekleri de sayar [SEC-04, SEC-05]", () => {
  test("identifierLimiter: farklı numaralarla bile IP başına sınırlı", async () => {
    const app = appWith(identifierLimiter);
    const hit = (identifier) => request(app).post("/x").send({ identifier });
    expect((await hit("5550000001")).status).toBe(200);
    expect((await hit("5550000002")).status).toBe(200);
    expect((await hit("5550000003")).status).toBe(429);
  });

  test("inviteAttemptLimiter: farklı e-postalarla bile IP başına sınırlı", async () => {
    const app = appWith(inviteAttemptLimiter);
    const hit = (email) => request(app).post("/x").send({ email, inviteCode: "ABC" });
    expect((await hit("a@x.com")).status).toBe(200);
    expect((await hit("b@x.com")).status).toBe(200);
    const third = await hit("c@x.com");
    expect(third.status).toBe(429);
    expect(third.body.success).toBe(false);
  });
});

describe("checkIdentifierService ad sızdırmaz [SEC-04]", () => {
  beforeEach(() => jest.clearAllMocks());

  test("manager_identifier: kayıtlı yönetici için yalnızca exists döner", async () => {
    prisma.user.findFirst.mockResolvedValue({ id: "m1", name: "Ayşe Yılmaz" });
    expect(
      await checkIdentifierService({ identifier: "ayse@example.com", purpose: "manager_identifier" })
    ).toEqual({ exists: true });
  });

  test("resident_phone: kayıtlı sakin için yalnızca exists döner", async () => {
    prisma.user.findFirst.mockResolvedValue({ id: "r1", name: "Mehmet Kaya" });
    expect(
      await checkIdentifierService({ identifier: "5321234567", purpose: "resident_phone" })
    ).toEqual({ exists: true });
  });

  test("kayıt yoksa exists:false", async () => {
    prisma.user.findFirst.mockResolvedValue(null);
    expect(
      await checkIdentifierService({ identifier: "5321234567", purpose: "resident_phone" })
    ).toEqual({ exists: false });
  });
});
