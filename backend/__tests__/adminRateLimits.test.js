import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";

process.env.JWT_SECRET = "test_mobile_jwt_secret_minimum_32_chars";
process.env.ADMIN_JWT_SECRET = "test_admin_jwt_secret_minimum_32_chars_ok";

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: {
    adminSession: {
      findFirst: async ({ where }) => ({
        id: where.id,
        lastUsedAt: new Date(),
        admin: { id: where.adminId, email: "x@ornek.com", name: "X", role: "SUPER_ADMIN", isActive: true, totpEnabledAt: new Date() },
      }),
    },
  },
}));

// Giriş uçları hep başarısız, diğerleri hep başarılı döner: burada yalnız limitler sınanır.
const FAILING = ["adminLogin", "adminLoginTotp", "adminRefresh", "getInvite", "acceptInvite"];
const controllerNames = Object.keys(await import("../src/controllers/adminController.js"));
jest.unstable_mockModule("../src/controllers/adminController.js", () =>
  Object.fromEntries(
    controllerNames.map((name) => [name, (req, res) => res.status(FAILING.includes(name) ? 401 : 200).json({ data: null })])
  )
);

const router = (await import("../src/routes/adminRoutes.js")).default;
const { TRUST_PROXY } = await import("../src/config/network.js");
const { generateAdminAccessToken, generateAdminChallengeToken } = await import("../src/utils/adminTokens.js");

const app = express();
app.set("trust proxy", TRUST_PROXY);
app.use(express.json());
app.use(router);
app.use((err, req, res, _next) => res.status(400).json({ message: err.message }));

let lastIp = 0;
const newIp = () => `203.0.113.${++lastIp}`;
const post = (path, ip, body = {}) => request(app).post(path).set("X-Forwarded-For", ip).send(body);
const login = (ip, email) => post("/auth/login", ip, { email, password: "yanlis" });

async function repeat(n, fn) {
  const statuses = [];
  for (let i = 0; i < n; i++) statuses.push((await fn(i)).status);
  return statuses;
}

describe("admin giriş limiti [NEW-8]", () => {
  test("bir kişinin hatalı denemeleri aynı ağdaki ekip arkadaşını kilitlemez", async () => {
    const ip = newIp();
    expect(await repeat(6, () => login(ip, "ayse@ornek.com"))).toEqual([401, 401, 401, 401, 401, 429]);
    expect((await login(ip, "mehmet@ornek.com")).status).toBe(401);
  });

  test("e-postanın yazılışını değiştirmek limiti aşmaz", async () => {
    const ip = newIp();
    await repeat(5, () => login(ip, "ayse@ornek.com"));
    expect((await login(ip, " AYSE@ornek.com ")).status).toBe(429);
  });

  test("aynı ağdan çok sayıda farklı hesap denenemez", async () => {
    const ip = newIp();
    const statuses = await repeat(31, (i) => login(ip, `kisi${i}@ornek.com`));
    expect(statuses.slice(0, 30)).toEqual(Array(30).fill(401));
    expect(statuses[30]).toBe(429);
  });

  test("doğrulama kodu adımı kişi başına sayılır", async () => {
    const ip = newIp();
    const totp = (id) => post("/auth/login/totp", ip, { challengeToken: generateAdminChallengeToken({ id }), code: "123456" });
    expect(await repeat(6, () => totp("a1"))).toEqual([401, 401, 401, 401, 401, 429]);
    expect((await totp("a2")).status).toBe(401);
  });
});

test("oturum yenileme başarısız denemeleri IP başına sınırlı [SEC-10]", async () => {
  const ip = newIp();
  const refresh = (from) => post("/auth/refresh", from, { refreshToken: "gecersiz-belirtec" });
  const statuses = await repeat(31, () => refresh(ip));
  expect(statuses[29]).toBe(401);
  expect(statuses[30]).toBe(429);
  expect((await refresh(newIp())).status).toBe(401);
  // Eskimiş sekmelerin yenileme denemeleri girişi kapatmamalı.
  expect((await login(ip, "ayse@ornek.com")).status).toBe(401);
});

test("hassas işlem limiti admin başına sayılır, aynı ağdaki admin etkilenmez", async () => {
  const ip = newIp();
  const backup = (id) =>
    post("/backups/create", ip).set("Authorization", `Bearer ${generateAdminAccessToken({ id, role: "SUPER_ADMIN" }, `s-${id}`)}`);
  const statuses = await repeat(11, () => backup("a1"));
  expect(statuses[9]).toBe(200);
  expect(statuses[10]).toBe(429);
  expect((await backup("a2")).status).toBe(200);
});

describe("ADMIN_ALLOWED_IPS [NEW-8]", () => {
  const nodeEnv = process.env.NODE_ENV;
  beforeEach(() => {
    process.env.NODE_ENV = "production";
    process.env.ADMIN_ALLOWED_IPS = "198.51.100.1, 198.51.100.2";
  });
  afterEach(() => {
    process.env.NODE_ENV = nodeEnv;
    delete process.env.ADMIN_ALLOWED_IPS;
  });

  test.each([
    ["post", "/auth/login"],
    ["post", "/auth/login/totp"],
    ["post", "/auth/refresh"],
    ["get", "/auth/invite/belirtec"],
    ["post", "/auth/invite/accept"],
    ["get", "/users"],
  ])("listede olmayan IP: %s %s → 403", async (method, path) => {
    const res = await request(app)[method](path).set("X-Forwarded-For", newIp());
    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/IP adresinden/);
  });

  test("listedeki IP geçer", async () => {
    expect((await login("198.51.100.2", "ayse@ornek.com")).status).toBe(401);
  });
});
