import { PricingInputError } from "./errors.js";

export function toCents(amount: unknown, field = "price"): number {
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount < 0) {
    throw new PricingInputError(`${field} must be a finite, non-negative number`);
  }
  return Math.round((amount + Number.EPSILON) * 100);
}

export function fromCents(cents: number): number {
  return cents / 100;
}

// Half-up rounding for non-negative values, returned in integer cents.
export function percentageOfCents(cents: number, percentage: number): number {
  return Math.floor((cents * percentage + 50) / 100);
}
