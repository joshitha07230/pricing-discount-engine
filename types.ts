export interface CartItem { unitPrice: number; quantity: number }
export type LoyaltyTier = "none" | "silver" | "gold";
export type Destination = "domestic" | "international";
export interface Cart {
  items: CartItem[];
  coupon?: string;
  loyalty?: LoyaltyTier;
  destination?: Destination;
}
export interface QuoteBreakdown {
  subtotal: number;
  couponDiscount: number;
  loyaltyDiscount: number;
  discounts: number;
  discountedSubtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
