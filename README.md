# Quickeee 🛍️

### A playful shopping experience built with React, TypeScript, and Zustand.

Quickeee is a responsive, frontend-only shopping flow for a fictional Indian lifestyle store. It takes shoppers from product discovery through coupons and mock checkout to order confirmation.

---

## ✨ Screenshots

| Product Listing | Shopping Bag |
|---|---|
| ![Product listing route](./public/screenshots/product-listing-route.jpg) | ![Shopping bag route](./public/screenshots/shopping-bag-route.jpg) |

| Coupons | Checkout |
|---|---|
| ![Coupons route](./public/screenshots/coupons-route.jpg) | ![Checkout route](./public/screenshots/checkout-route.jpg) |

| Order Confirmation |
|---|
| ![Order success route](./public/screenshots/order-success-route.jpg) |

The captures show all five routes at the available 776 CSS-pixel browser viewport. Separate phone-sized and desktop-wide captures remain to be added.

---

## 🚀 Overview

This project demonstrates a complete client-side shopping journey with synchronized cart totals, coupon eligibility, safe mocked payment options, and a persisted order receipt.

## ✨ Features

### Product discovery
- Browse 12 curated products with search, category filters, and sorting.
- Select product variants and add items to the bag.

### Shopping bag and coupons
- Change quantities and variants, remove items, and review a five-line price breakdown.
- See delivery charges and the free-delivery threshold.
- Apply one coupon at a time; expired and ineligible offers show clear reasons.

### Mock checkout and confirmation
- Use a saved mock address or edit delivery details.
- Choose UPI, card, net banking, or cash on delivery.
- Validate payment methods and enforce the COD amount limit.
- Review a receipt from the saved order snapshot; COD is shown as payable on delivery.

### User experience
- Responsive page layouts, accessible controls, visible focus states, and reduced-motion support.
- Persist shopping and order state locally across refreshes.

## 🧰 Tech stack

| Technology | Purpose |
|---|---|
| React 19 + TypeScript | Typed, component-based interface |
| Vite | Development server and production build |
| Tailwind CSS 4 | Utility-first styling |
| Zustand | Shared cart, coupon, and order state |
| React Router | Client-side routes |
| Motion | Interface animations |
| Lucide React | Icons |
| LocalStorage | Client-side persistence |

## 🔄 User journey

```text
Product Listing → Shopping Bag → Coupons → Checkout → Order Confirmation
```

## 🏗️ Architecture

Major pages own their page-specific components and hooks. Shared UI lives in `src/components/`; state, fixtures, types, and business logic are kept separately.

```text
src/
├── components/
│   ├── Footer/
│   ├── Navbar/
│   ├── PriceSummary/
│   ├── Toast/
│   └── EmptyState.tsx
├── data/
│   ├── products.ts
│   └── coupons.ts
├── pages/
│   ├── ProductListing/
│   ├── ShoppingBag/
│   ├── Coupons/
│   ├── Checkout/
│   └── OrderSuccess/
├── store/
│   └── useStore.ts
├── types/
│   └── index.ts
└── utils/
    ├── coupons.ts
    ├── order.ts
    ├── payment.ts
    ├── pricing.ts
    └── validate.ts
```

## 🎨 Design decisions and thought process

- **Visual direction:** A playful, editorial storefront with warm off-white surfaces, near-black type, acid-lime actions, and pink, orange, lavender, and sky-blue accents. Space Grotesk gives headings energy; Inter keeps details and forms readable. Checkout is calmer and clearly labelled as a demo.
- **Architecture:** Page-local folders keep screen-specific UI close to its page; shared navigation, footer, price summary, and toast components are reusable.
- **State and safety:** Zustand and pricing/coupon utilities keep totals consistent. Mock data and LocalStorage make the journey refresh-safe; payment inputs remain transient and are excluded from saved orders.
- **Trade-offs:** A frontend-only build is simple to run and explore, but cannot validate live inventory, fulfillment, or payment behavior. Product imagery depends on external Unsplash URLs.
- **With more time:** Add focused pricing and checkout tests, broaden keyboard and screen-reader checks, and package optimized product images locally. Real services would need a backend and a separately reviewed payment integration.

## ⚙️ Installation and setup

Requires a current Node.js LTS release and npm. From the project root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 🏭 Build and verification

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run preview
```

The production output is written to `dist/`. No automated unit-test script is configured; exercise the complete flow in the browser.

## 🎬 Demo video and submission links

- **Demo video:** Not recorded yet. The required 1–2 minute video should show the journey from listing through order success.
- **Live demo:** Not deployed yet.
- **Public GitHub repository:** Submit this project from a public repository and include its actual URL with the assignment response.
- **Reply deadline:** Respond to the original assignment message within the required five-day window.

## ⚠️ Known limitations

- No backend, authentication, inventory service, or real order fulfillment.
- Product and coupon data, address, and order confirmation are mock data stored client-side.
- Product photography is loaded from Unsplash and requires an internet connection; the UI includes an image fallback.
- Payment and delivery options are demonstrations, not live integrations.

## 🔒 Mock payment disclaimer

All payments are simulated in the browser. No real payment gateway is connected and no money is charged. Use dummy details only; raw payment inputs are not saved with completed orders.
