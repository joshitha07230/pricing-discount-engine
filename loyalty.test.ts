import { describe, expect, it } from "vitest";
import { loyaltyDiscount } from "../src/rules/loyalty.js";

describe("loyalty discounts", () => {
  it.each([
    { amount: 10000, tier: "none", expected: 0 },
    { amount: 10000, tier: "silver", expected: 500 },
    { amount: 10000, tier: "gold", expected: 1000 }
  ])("applies $tier loyalty", ({ amount, tier, expected }) => {
    expect(loyaltyDiscount(amount, tier)).toBe(expected);
  });
  it("rejects an unknown tier", () => {
    expect(() => loyaltyDiscount(1000, "platinum")).toThrow("loyalty");
  });
});
