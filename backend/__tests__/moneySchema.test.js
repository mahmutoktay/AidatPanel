import { moneySchema, MONEY_MAX } from "../src/validators/shared.js";

describe("moneySchema [ARC-23]", () => {
  const schema = moneySchema("Tutar pozitif olmalıdır");

  test.each([0.01, 1, 1250, 1250.5, 1250.55, 19.99, 568328978.33, 622720787.33, MONEY_MAX])("kabul: %p", (v) => {
    expect(schema.safeParse(v).success).toBe(true);
  });

  test.each([0, -5, 10.001, 0.005, MONEY_MAX + 1, NaN, Infinity, "100"])("red: %p", (v) => {
    expect(schema.safeParse(v).success).toBe(false);
  });

  test("hata mesajları Türkçe", () => {
    expect(schema.safeParse(-1).error.issues[0].message).toBe("Tutar pozitif olmalıdır");
    expect(schema.safeParse(1.234).error.issues[0].message).toMatch(/2 ondalık/);
  });
});
