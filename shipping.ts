import { PricingInputError } from "../errors.js";

export function shippingCost(discountedSubtotalCents: number, destination: unknown = "domestic"): number {
  if (destination === "international") return 1499;
  if (destination !== "domestic") throw new PricingInputError("destination must be domestic or international");
  return discountedSubtotalCents >= 5000 ? 0 : 499;
}
