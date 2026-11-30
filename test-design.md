# Test Design

## Objectives and scope
Verify subtotal arithmetic, discount order, shipping, tax rounding, invalid input handling and the quote breakdown. Payment, inventory, accounts, persistence, UI and currency conversion are out of scope.

## Equivalence partitions
| Input | Valid partition | Invalid partition |
|---|---|---|
| Unit price | finite number >= 0 | negative, string, NaN, infinity |
| Quantity | integer 1–99 | 0, 100+, fraction, negative, non-number |
| Coupon | absent, SAVE10, FLAT5 (trimmed, case-insensitive) | unknown code, non-string |
| Loyalty | none, silver, gold | any other value |
| Destination | domestic, international | any other value |

## Boundary value analysis
| Rule | Values | Expected |
|---|---|---|
| Quantity | 0, 1, 99, 100 | reject, accept, accept, reject |
| SAVE10 | 29.99, 30.00 | 0 discount, 10% discount |
| FLAT5 | 5.00, 5.01 | 0 discount, 5.00 discount |
| Domestic free shipping | 49.99, 50.00 | 4.99, free |
| Tax half-up | taxable cents 2, 3 | 0, 1 cent |

## Decision table (each case maps to named tests)
| Case | Coupon | Loyalty | Destination | Expected | Test mapping |
|---|---|---|---|---|---|
| D1 | none | none | domestic | no discount; domestic shipping | `Given a cart worth 55...` quote test |
| D2 | eligible SAVE10 | gold | domestic | coupon then gold discount | `Given a domestic cart...` quote test |
| D3 | eligible FLAT5 | silver | international | flat then silver; international shipping | coupon, loyalty and international shipping unit tests |
| D4 | SAVE10 below threshold | none | domestic | no coupon discount | coupon boundary test |
| D5 | unknown | none | domestic | reject with error | invalid coupon quote test |

## Given / When / Then scenarios
- Given a domestic cart, When SAVE10 and gold loyalty apply, Then both discounts appear in the required order.
- Given a cart worth 55, When quoted, Then domestic shipping is free.
- Given an international cart, When quoted, Then international shipping is 14.99.

Tax is applied to the discounted subtotal, not shipping. Shipping is selected after both discounts.
