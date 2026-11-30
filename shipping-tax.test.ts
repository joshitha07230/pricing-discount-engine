import { describe, expect, it } from "vitest";
import { shippingCost } from "../src/rules/shipping.js";
import { calculateTax } from "../src/rules/tax.js";

describe("shipping", () => {
  it.each([
    { amount: 4999, expected: 499 },
    { amount: 5000, expected: 0 },
    { amount: 5001, expected: 0 }
  ])("checks domestic shipping at $amount cents", ({ amount, expected }) => {
    expect(shippingCost(amount, "domestic")).toBe(expected);
  });
  it("charges international shipping", () => {
    expect(shippingCost(10000, "international")).toBe(1499);
  });
  it("rejects an invalid destination", () => {
    expect(() => shippingCost(1000, "Mars")).toThrow("destination");
  });
});
describe("tax", () => {
  it("calculates 18 percent with half-up cent rounding", () => {
    expect(calculateTax(1000)).toBe(180);
    expect(calculateTax(100)).toBe(18);
    expect(calculateTax(3)).toBe(1);
  });
});
