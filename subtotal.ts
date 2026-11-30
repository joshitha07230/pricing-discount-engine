import { PricingInputError } from "../errors.js";
import { toCents } from "../money.js";
import type { CartItem } from "../types.js";

export function subtotal(items: unknown): number {
  if (!Array.isArray(items) || items.length === 0) {
    throw new PricingInputError("items must be a non-empty array");
  }
  return items.reduce((sum: number, raw: unknown, index: number) => {
    if (typeof raw !== "object" || raw === null) {
      throw new PricingInputError(`item ${index + 1} must be an object`);
    }
    const item = raw as Partial<CartItem>;
    const price = toCents(item.unitPrice, `item ${index + 1} unitPrice`);
    if (!Number.isInteger(item.quantity) || (item.quantity as number) < 1 || (item.quantity as number) > 99) {
      throw new PricingInputError(`item ${index + 1} quantity must be an integer from 1 to 99`);
    }
    return sum + price * (item.quantity as number);
  }, 0);
}
