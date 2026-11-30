import { percentageOfCents } from "../money.js";

export function calculateTax(discountedSubtotalCents: number): number {
  return percentageOfCents(discountedSubtotalCents, 18);
}
