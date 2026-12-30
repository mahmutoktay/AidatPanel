import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import request from "supertest";

process.env.JWT_SECRET = "test_mobile_jwt_secret_minimum_32_chars";
process.env.ADMIN_JWT_SECRET = "test_admin_jwt_secret_minimum_32_chars_ok";

const { TRUST_PROXY, listenHost } = await import("../src/config/network.js");
const { apiRateLimitKey } = await import("../src/utils/apiRateLimitKey.js");

const app = express();
app.set("trust proxy", TRUST_PROXY);
app.use(cookieParser());
app.use("/api/v1", (req, res) => res.json({ ip: req.ip, key: apiRateLimitKey(req) }));

const get = (path, headers = {}) =>
  request(app).get(`/api/v1${path}`).set({ "X-Forwarded-For": "203.0.113.7", ...headers }).then((r) => r.body);

describe("istemci IP'si [SEC-12]", () => {
  test("aynı makinedeki vekilin ilettiği IP kullanılır", async () => {
    expect((await get("/me")).ip).toBe("203.0.113.7");
  });

  test("istemcinin uydurduğu X-Forwarded-For girdisi yok sayılır", async () => {
    // nginx gerçek adresi sona ekler; soldaki değer istemciden gelmiştir.
    expect((await get("/me", { "X-Forwarded-For": "1.1.1.1, 203.0.113.7" })).ip).toBe("203.0.113.7");
  });

  test("aynı makineden gelmeyen bağlantının X-Forwarded-For'una güvenilmez", () => {
    const trust = app.get("trust proxy fn");
    expect(trust("127.0.0.1", 0)).toBe(true);
    expect(trust("::1", 0)).toBe(true);
    expect(trust("198.51.100.4", 0)).toBe(false);
  });

  test("üretimde yalnız yerel adres dinlenir, geliştirmede tüm ağ", () => {
    expect(listenHost({ NODE_ENV: "production" })).toBe("127.0.0.1");
    expect(listenHost({ NODE_ENV: "development" })).toBeUndefined();
    expect(listenHost({ NODE_ENV: "production", HOST: "0.0.0.0" })).toBe("0.0.0.0");
  });
});

describe("genel API limiti anahtarı [SEC-12]", () => {
  const user = (secret, opts) => jwt.sign({ id: "u1", role: "MANAGER" }, secret, opts);
  const admin = (type = "admin") => jwt.sign({ id: "a1", type }, process.env.ADMIN_JWT_SECRET);
  const bearer = (token) => ({ Authorization: `Bearer ${token}` });

  test("geçerli mobil belirteç kullanıcıya göre sayılır", async () => {
    expect((await get("/me", bearer(user(process.env.JWT_SECRET)))).key).toBe("user:u1");
  });

  test("geçerli admin çerezi admin'e göre sayılır", async () => {
    expect((await get("/admin/users", { Cookie: `admin_token=${admin()}` })).key).toBe("admin:a1");
  });

  test.each([
    ["belirteç yok", "/me", {}],
    ["sahte imza", "/me", bearer(user("baska_bir_sir_en_az_32_karakter_uzun"))],
    ["süresi dolmuş", "/me", bearer(user(process.env.JWT_SECRET, { expiresIn: -10 }))],
    ["bozuk belirteç", "/me", bearer("abc")],
    ["admin ucunda mobil belirteç", "/admin/users", bearer(user(process.env.JWT_SECRET))],
    ["admin ucunda refresh belirteci", "/admin/users", bearer(admin("admin_refresh"))],
  ])("%s → IP'ye göre sayılır", async (_ad, path, headers) => {
    expect((await get(path, headers)).key).toBe("203.0.113.7");
  });
});
