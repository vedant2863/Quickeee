# Proposal

## Why

Quickeee is a frontend engineering assignment that requires a complete, production-quality e-commerce checkout experience built entirely in the browser. No working product exists yet — the repository contains only the assignment PDF and OpenSpec scaffolding, so the entire application must be built from scratch.

## What Changes

- Initialize a Vite + React + TypeScript project with Tailwind CSS, Zustand, React Router DOM, Motion (`motion/react`), and Lucide React.
- Build five complete pages: Product Listing, Shopping Bag, Coupons, Checkout, and Order Success.
- Implement a Zustand store with LocalStorage persistence covering cart items, applied coupon, and completed order.
- Create 12+ realistic mock products with categories, variants, prices, and badge data.
- Implement five coupons with flat, percentage, minimum-order, and free-shipping discount types.
- Build a validated checkout form covering address fields and four payment methods (UPI, card, net banking, COD) with mock payment simulation.
- Display an animated order success screen showing all confirmed order details.
- Apply a "playful Gen-Z commerce" visual design using the specified color palette (#F8F7F0 background, #D9FF43 primary acid-green accents), Space Grotesk headlines, and Inter body text.
- Add Motion animations: staggered product cards, hover/tap interactions, cart removal animation, page transitions, and an animated success checkmark.
- Make the entire application responsive across desktop, tablet, and mobile.
- Write a complete README for GitHub submission.

## Capabilities

### New Capabilities

- `product-catalog`: Browse, search, filter by category, and sort a mock product catalog; select product variants; add items to the cart with toast feedback.
- `shopping-cart`: View cart contents, adjust quantities, remove items, see real-time price calculations (subtotal, delivery, discount, total), and persist cart to LocalStorage.
- `coupon-engine`: List available coupons, apply or remove a single coupon, validate eligibility rules (minimum order, expiry, cap), and calculate the resulting discount.
- `checkout-flow`: Enter and validate a delivery address and payment method, simulate a payment submission, and transition to order confirmation.
- `order-confirmation`: Display a unique mock order ID, all ordered items, delivery address, payment method, final amount, and estimated delivery date after a successful mock checkout.

### Modified Capabilities

_(none — greenfield project)_

## Impact

- **New project files**: `package.json`, `vite.config.ts`, `tailwind.config.js`, `tsconfig.json`, all source files under `src/`.
- **Dependencies introduced**: react, react-dom, react-router-dom, zustand, motion, lucide-react, tailwindcss, @fontsource/space-grotesk, @fontsource/inter (or Google Fonts CDN).
- **No backend, database, or external API** is required or introduced.
- **No existing code** will be modified or deleted.
