import { describe, expect, it } from "vitest";
import { subtotal } from "../src/rules/subtotal.js";
import { PricingInputError } from "../src/errors.js";

describe("subtotal", () => {
  it.each([
    { item: { unitPrice: 10, quantity: 1 }, expected: 1000 },
    { item: { unitPrice: 1.25, quantity: 99 }, expected: 12375 }
  ])("multiplies price by quantity", ({ item, expected }) => {
    expect(subtotal([item])).toBe(expected);
  });
  it.each([0, 100, 1.5, -1])("rejects quantity %s", (quantity) => {
    expect(() => subtotal([{ unitPrice: 2, quantity }])).toThrow(PricingInputError);
  });
  it("accepts boundary quantities 1 and 99", () => {
    expect(subtotal([{ unitPrice: 1, quantity: 1 }, { unitPrice: 1, quantity: 99 }])).toBe(10000);
  });
  it("rejects negative and non-numeric prices", () => {
    expect(() => subtotal([{ unitPrice: -1, quantity: 1 }])).toThrow("non-negative");
    expect(() => subtotal([{ unitPrice: "2", quantity: 1 }])).toThrow("non-negative");
  });
  it("rejects an empty item list", () => {
    expect(() => subtotal([])).toThrow(PricingInputError);
  });
});
