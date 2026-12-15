import { toCents, fromCents, roundMoney, sumMoney, splitMoney } from "../src/utils/money.js";
import { sumPaymentAmounts } from "../src/utils/duePaymentTotals.js";

describe("money [ARC-14]", () => {
  test("toCents / fromCents", () => {
    expect(toCents("1250.50")).toBe(125050);
    expect(toCents(19.99)).toBe(1999);
    expect(toCents(null)).toBe(0);
    expect(toCents("abc")).toBe(0);
    expect(fromCents(125050)).toBe(1250.5);
  });

  test("sumMoney float hatası yapmaz", () => {
    expect(0.1 + 0.2).not.toBe(0.3);
    expect(sumMoney([0.1, 0.2])).toBe(0.3);
    expect(sumMoney(["333.33", "333.33", "333.34"])).toBe(1000);
    expect(sumMoney([])).toBe(0);
  });

  test("roundMoney", () => {
    expect(roundMoney(10.005 * 3)).toBeCloseTo(30.02, 2);
    expect(roundMoney("12.345")).toBe(12.35);
  });

  test("splitMoney toplamı her zaman korur", () => {
    for (const [total, parts] of [[100, 3], [10, 3], [0.05, 3], [1000, 7], [99.99, 4], [0, 5], [50, 1]]) {
      const out = splitMoney(total, parts);
      expect(out).toHaveLength(parts);
      expect(sumMoney(out)).toBe(roundMoney(total));
      expect(Math.max(...out) - Math.min(...out)).toBeLessThanOrEqual(0.01 + 1e-9);
    }
    expect(splitMoney(100, 3)).toEqual([33.34, 33.33, 33.33]);
  });

  test("sumPaymentAmounts kuruş üzerinden toplar", () => {
    expect(sumPaymentAmounts([{ amount: "0.1" }, { amount: "0.2" }])).toBe(0.3);
    expect(sumPaymentAmounts(null)).toBe(0);
  });
});
