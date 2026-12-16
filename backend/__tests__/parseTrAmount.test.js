import { parseTrAmount } from "../src/utils/parseTrAmount.js";

describe("parseTrAmount [ARC-11 / TST-04]", () => {
  test.each([
    ["1.250,50", 1250.5],
    ["1250,50", 1250.5],
    ["1 250,50", 1250.5],
    ["1,234.56", 1234.56],
    ["12.345.678,90", 12345678.9],
    ["1250", 1250],
    ["1250.50", 1250.5],
    ["12.5", 12.5],
    ["0,99", 0.99],
    [1250.5, 1250.5],
  ])("%p → %p", (input, expected) => {
    expect(parseTrAmount(input)).toBe(expected);
  });

  test.each([
    ["1.000", 1000],
    ["1.250", 1250],
    ["12.000", 12000],
    ["1.234.567", 1234567],
  ])("yalnız binlik noktası: %p → %p", (input, expected) => {
    expect(parseTrAmount(input)).toBe(expected);
  });

  test("başta sıfır olan nokta binlik sayılmaz", () => {
    expect(parseTrAmount("0.500")).toBe(0.5);
  });

  test.each([null, undefined, "", "   ", "abc", "₺"])("geçersiz: %p → null", (input) => {
    expect(parseTrAmount(input)).toBeNull();
  });
});
