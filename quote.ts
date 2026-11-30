import { fromCents } from "./money.js";
import { subtotal as calculateSubtotal } from "./rules/subtotal.js";
import { couponDiscount } from "./rules/coupon.js";
import { loyaltyDiscount } from "./rules/loyalty.js";
import { shippingCost } from "./rules/shipping.js";
import { calculateTax } from "./rules/tax.js";
import type { Cart, QuoteBreakdown } from "./types.js";

export function quote(cart: Cart): QuoteBreakdown {
  if (typeof cart !== "object" || cart === null) throw new TypeError("cart must be an object");
  const subtotalCents = calculateSubtotal(cart.items);
  const couponCents = couponDiscount(subtotalCents, cart.coupon);
  const afterCoupon = Math.max(0, subtotalCents - couponCents);
  const loyaltyCents = Math.min(afterCoupon, loyaltyDiscount(afterCoupon, cart.loyalty ?? "none"));
  const discountedCents = Math.max(0, afterCoupon - loyaltyCents);
  const shippingCents = shippingCost(discountedCents, cart.destination ?? "domestic");
  const taxCents = calculateTax(discountedCents);

  return {
    subtotal: fromCents(subtotalCents),
    couponDiscount: fromCents(couponCents),
    loyaltyDiscount: fromCents(loyaltyCents),
    discounts: fromCents(couponCents + loyaltyCents),
    discountedSubtotal: fromCents(discountedCents),
    shipping: fromCents(shippingCents),
    tax: fromCents(taxCents),
    total: fromCents(discountedCents + shippingCents + taxCents)
  };
}
