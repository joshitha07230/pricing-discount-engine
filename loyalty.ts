import { PricingInputError } from "../errors.js";
import { percentageOfCents } from "../money.js";

export function loyaltyDiscount(amountCents: number, tier: unknown = "none"): number {
  if (tier === "none") return 0;
  if (tier === "silver") return percentageOfCents(amountCents, 5);
  if (tier === "gold") return percentageOfCents(amountCents, 10);
  throw new PricingInputError("loyalty must be none, silver, or gold");
}
