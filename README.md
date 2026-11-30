# Test-Driven Pricing and Discount Engine

A TypeScript pricing library for an online store.

## Requirements
Node.js 22+ and npm.

## Setup and checks
```bash
npm install
npm test
npm run typecheck
npm run lint
npm run coverage
```

## Rule order
1. Validate items and calculate subtotal.
2. Apply one coupon: `SAVE10` (10% off at subtotal >= 30) or `FLAT5` (5 off above 5).
3. Apply loyalty discount to the amount after the coupon: silver 5%, gold 10%.
4. Calculate shipping from the post-discount subtotal: domestic free at >= 50, otherwise 4.99; international 14.99.
5. Calculate 18% tax on the discounted subtotal, rounded half-up to cents.
6. Add discounted subtotal, shipping and tax.

Money is represented as integer cents inside the calculation. Coupon codes are trimmed and case-insensitive. Invalid input throws `PricingInputError`.

## Example
```ts
import { quote } from "./src/quote.js";
const result = quote({
  items: [{ unitPrice: 20, quantity: 2 }],
  coupon: "SAVE10",
  loyalty: "gold",
  destination: "domestic"
});
console.log(result);
```

## TDD evidence
This starter contains implementation and tests, but does not claim to contain a historical red/green commit sequence. To demonstrate TDD honestly, create commits while developing: first commit a failing test, then the implementation that makes it pass, then a refactor. Repeat for each rule. Suggested messages: `test: add failing coupon boundary tests`, `feat: implement coupon rules`, `refactor: simplify coupon validation`.

## Coverage
`npm run coverage` creates `coverage/index.html`. Vitest is configured to enforce at least 90% branch coverage. Run it and capture the actual report for submission.
