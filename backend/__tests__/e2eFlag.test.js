import { isE2E, e2eProductionWarning } from "../src/config/e2e.js";

describe("AIDATPANEL_E2E bayrağı üretimde geçersiz [SEC-21]", () => {
  const env = { ...process.env };
  afterEach(() => {
    process.env = { ...env };
  });

  test("geliştirmede bayrak etkindir", () => {
    process.env.NODE_ENV = "development";
    process.env.AIDATPANEL_E2E = "1";
    expect(isE2E()).toBe(true);
    expect(e2eProductionWarning()).toBeNull();
  });

  test("üretimde bayrak yok sayılır ve uyarı üretilir", () => {
    process.env.NODE_ENV = "production";
    process.env.AIDATPANEL_E2E = "1";
    expect(isE2E()).toBe(false);
    expect(e2eProductionWarning()).toMatch(/AIDATPANEL_E2E/);
  });

  test("bayrak yoksa kapalı", () => {
    process.env.NODE_ENV = "production";
    delete process.env.AIDATPANEL_E2E;
    expect(isE2E()).toBe(false);
    expect(e2eProductionWarning()).toBeNull();
  });
});
