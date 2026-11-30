import { describe, expect, it } from "vitest";
import { quote } from "../src/quote.js";

describe("quote integration", () => {
  it("Given a domestic cart, When SAVE10 and gold loyalty apply, Then it returns the full breakdown", () => {
    expect(quote({
      items: [{ unitPrice: 20, quantity: 2 }],
      coupon: "SAVE10",
      loyalty: "gold",
      destination: "domestic"
    })).toEqual({
      subtotal: 40, couponDiscount: 4, loyaltyDiscount: 3.6,
      discounts: 7.6, discountedSubtotal: 32.4, shipping: 4.99,
      tax: 5.83, total: 43.22
    });
  });
  it("Given a cart worth 55, When quoted, Then domestic shipping is free", () => {
    expect(quote({ items: [{ unitPrice: 55, quantity: 1 }] }).shipping).toBe(0);
  });
  it("Given an international cart, When quoted, Then international shipping is 14.99", () => {
    expect(quote({ items: [{ unitPrice: 10, quantity: 1 }], destination: "international" }).shipping).toBe(14.99);
  });
  it("does not allow the discounted subtotal to become negative", () => {
    expect(quote({ items: [{ unitPrice: 5.01, quantity: 1 }], coupon: "FLAT5", loyalty: "gold" }).discountedSubtotal).toBe(0);
  });
  it("rejects an invalid coupon", () => {
    expect(() => quote({ items: [{ unitPrice: 10, quantity: 1 }], coupon: "BAD" })).toThrow("unknown coupon");
  });
});
