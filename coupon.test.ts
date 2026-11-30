import { describe, expect, it } from "vitest";
import { couponDiscount } from "../src/rules/coupon.js";

describe("coupon rules", () => {
  it.each([
    { amount: 2999, code: "SAVE10", expected: 0 },
    { amount: 3000, code: "SAVE10", expected: 300 },
    { amount: 500, code: "FLAT5", expected: 0 },
    { amount: 501, code: "FLAT5", expected: 500 },
    { amount: 10000, code: "FLAT5", expected: 500 }
  ])("checks coupon threshold for $code at $amount cents", ({ amount, code, expected }) => {
    expect(couponDiscount(amount, code)).toBe(expected);
  });
  it("trims and ignores coupon case", () => {
    expect(couponDiscount(5000, " save10 ")).toBe(500);
  });
  it("rejects unknown coupon codes", () => {
    expect(() => couponDiscount(5000, "NOPE")).toThrow("unknown coupon");
  });
  it("allows no coupon", () => {
    expect(couponDiscount(1000)).toBe(0);
  });
});
