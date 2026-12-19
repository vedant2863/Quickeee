# Quickeee

### A playful, responsive shopping experience built with React, TypeScript, and Zustand.

Quickeee is a frontend-only storefront for a fictional Indian lifestyle shop. Explore products, manage a bag, apply coupons, complete a clearly labelled mock checkout, and view an order confirmation.

**Live demo:** [quickeee-b6h2.vercel.app](https://quickeee-b6h2.vercel.app/)

## Screenshots

| Product Listing | Shopping Bag |
|---|---|
| ![Product listing](./public/screenshots/product-listing-route.jpg) | ![Shopping bag](./public/screenshots/shopping-bag-route.jpg) |

| Coupons | Checkout |
|---|---|
| ![Coupons](./public/screenshots/coupons-route.jpg) | ![Checkout](./public/screenshots/checkout-route.jpg) |

| Order Confirmation |
|---|
| ![Order confirmation](./public/screenshots/order-success-route.jpg) |

## Features

- Browse, search, filter, and sort the product catalogue; choose product variants.
- Add products to the bag, update quantities, and review itemized totals.
- Apply eligible coupons and see why other offers are unavailable.
- Check out using mocked UPI, card, net banking, or cash on delivery.
- View a persistent order confirmation with purchased items and accurate payment status.
- Use the flow on mobile or desktop, with keyboard-accessible controls and reduced-motion support.

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- Zustand
- React Router
- Motion and Lucide React
- LocalStorage for client-side shopping and order state

## Shopping journey

`Product Listing → Shopping Bag → Coupons → Checkout → Order Confirmation`

## Architecture

The app is organized by feature: each major screen has its own page folder and page-specific components. Shared UI is in `src/components/`, while mock data, state, types, and business logic live in their respective folders.

```text
src/
├── components/   # Shared navigation, footer, price summary, and UI
├── data/         # Product and coupon fixtures
├── pages/        # Listing, bag, coupons, checkout, and confirmation
├── store/        # Shared Zustand state
├── types/        # Shared TypeScript types
└── utils/        # Pricing, coupons, payment validation, and order helpers
```

## Design direction and decisions

- **Visual direction:** A playful, editorial storefront with warm off-white surfaces, near-black type, acid-lime actions, and pink, orange, lavender, and sky-blue accents.
- **Typography:** Space Grotesk adds character to headings; Inter keeps product details and checkout forms easy to scan.
- **Component structure:** Page-specific UI stays close to its screen, while shared components and centralized pricing logic keep the experience consistent.
- **State and safety:** Zustand and LocalStorage keep the mock shopping journey in sync across refreshes. Payment inputs are transient and are not included in saved order data.
- **Trade-off:** A frontend-only app is easy to run and explore, but cannot provide live inventory, fulfillment, or payment processing.
- **With more time:** Add focused pricing and checkout tests, broaden screen-reader testing, and package optimized product images locally.

## Getting started

Requires Node.js (LTS recommended) and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Build and checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```

Vite writes the production build to `dist/`.

## Mock payment and limitations

Payments are simulated in the browser. No real payment gateway is connected and no money is charged. Use dummy details only.

- There is no backend, authentication, inventory service, or live fulfillment.
- Product, coupon, address, and order data are mocked and stored client-side.
- Product images are loaded from Unsplash and require an internet connection.
- Payment and delivery options are demonstrations, not live integrations.
