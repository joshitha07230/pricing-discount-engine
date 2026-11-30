import { PricingInputError } from "../errors.js";
import { percentageOfCents } from "../money.js";

export function couponDiscount(amountCents: number, coupon?: unknown): number {
  if (coupon === undefined || coupon === null || coupon === "") return 0;
  if (typeof coupon !== "string") throw new PricingInputError("coupon must be a string");
  const code = coupon.trim().toUpperCase();
  if (code === "SAVE10") return amountCents >= 3000 ? percentageOfCents(amountCents, 10) : 0;
  if (code === "FLAT5") return amountCents > 500 ? Math.min(500, amountCents) : 0;
  throw new PricingInputError(`unknown coupon: ${coupon}`);
}
