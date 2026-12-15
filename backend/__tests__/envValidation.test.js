import { validateEnv } from "../src/config/env.js";
import { getAdminSecret } from "../src/utils/adminTokens.js";

const ok = {
  DATABASE_URL: "postgresql://u:p@h/db",
  JWT_SECRET: "j".repeat(40),
  REFRESH_TOKEN_SECRET: "r".repeat(40),
};

describe("validateEnv [SEC-16]", () => {
  test("geliştirmede temel değişkenler yeterli", () => {
    expect(validateEnv({ ...ok, NODE_ENV: "development" })).toEqual([]);
  });

  test("eksik ve kısa secret raporlanır", () => {
    const problems = validateEnv({ NODE_ENV: "development", JWT_SECRET: "kisa" });
    expect(problems.join("|")).toMatch(/DATABASE_URL/);
    expect(problems.join("|")).toMatch(/JWT_SECRET: en az 16/);
    expect(problems.join("|")).toMatch(/REFRESH_TOKEN_SECRET/);
  });

  test("üretimde ADMIN_JWT_SECRET zorunlu, ≥32 ve ayrı", () => {
    const prod = { ...ok, NODE_ENV: "production" };
    expect(validateEnv(prod).join("|")).toMatch(/ADMIN_JWT_SECRET/);
    expect(validateEnv({ ...prod, ADMIN_JWT_SECRET: "kisa" }).join("|")).toMatch(/ADMIN_JWT_SECRET/);
    expect(validateEnv({ ...prod, ADMIN_JWT_SECRET: ok.JWT_SECRET }).join("|")).toMatch(/aynı olamaz/);
    expect(validateEnv({ ...prod, ADMIN_JWT_SECRET: "a".repeat(40) })).toEqual([]);
  });
});

describe("getAdminSecret [SEC-16]", () => {
  const env = { ...process.env };
  afterEach(() => {
    process.env = { ...env };
  });

  test("üretimde JWT_SECRET'a geri düşmez", () => {
    process.env.NODE_ENV = "production";
    delete process.env.ADMIN_JWT_SECRET;
    process.env.JWT_SECRET = "j".repeat(40);
    expect(() => getAdminSecret()).toThrow(/ADMIN_JWT_SECRET/);
    process.env.ADMIN_JWT_SECRET = "a".repeat(40);
    expect(getAdminSecret()).toBe("a".repeat(40));
  });

  test("geliştirmede geri düşer", () => {
    process.env.NODE_ENV = "development";
    delete process.env.ADMIN_JWT_SECRET;
    process.env.JWT_SECRET = "j".repeat(40);
    expect(getAdminSecret()).toBe("j".repeat(40));
  });
});
