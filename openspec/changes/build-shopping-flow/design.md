# Design

## Context

This is a greenfield frontend-only project. See `proposal.md – Why` for motivation. The workspace contains only the assignment PDF; no Vite project, no source code, and no package manager artifacts exist yet. All decisions below are made without legacy code constraints.

## Goals / Non-Goals

**Goals:**
- Establish a clean, maintainable project scaffold (Vite + React + TypeScript + Tailwind).
- Implement all five pages with a single shared Zustand store persisted to LocalStorage.
- Keep all business logic (pricing, coupon validation, form validation) in pure utility functions, not scattered across React components.
- Produce a TypeScript build with zero `any` usages and zero compiler errors.

**Non-Goals:**
- No real backend, API calls, payment gateway, or authentication.
- No SSR or static-site generation.
- No test suite (unit or end-to-end) — the assignment does not require it.
- No i18n beyond INR currency formatting.
- No dark mode.

## Decisions

### 1. State management: Zustand with `persist` middleware

Zustand's `persist` middleware writes the store slice to LocalStorage automatically on every mutation. This satisfies the cart-persistence requirement without manual `useEffect` serialisation calls.

Alternatives considered:
- **Context + useReducer**: More verbose, no built-in persistence, would require manual `localStorage.setItem` calls throughout.
- **Redux Toolkit**: Heavier boilerplate for a single-page assignment with no async thunks needed.

The store is split into logical slices within a single `useStore` hook: `cart`, `coupon`, `checkout`, and `order`. Only `cart` and `order` are persisted; UI state (search, filters, sort) is derived or component-local.

### 2. Routing: React Router DOM v6 with flat routes

Five routes: `/` (ProductListing), `/bag` (ShoppingBag), `/coupons` (Coupons), `/checkout` (Checkout), `/order-success` (OrderSuccess).

Navigation guards are implemented as lightweight redirect components: if the user lands on `/checkout` with an empty cart, they are redirected to `/`; if they land on `/order-success` with no completed order in the store, they are redirected to `/`.

Alternatives considered:
- **TanStack Router**: Better type-safety on params, but adds complexity without benefit for flat five-route navigation.

### 3. Styling: Tailwind CSS with custom theme tokens

The color palette, fonts, and spacing from the design brief are encoded in `tailwind.config.js` as custom design tokens (`colors.primary`, `colors.pink`, etc.) so components reference semantic names rather than raw hex values.

Google Fonts CDN loads Space Grotesk and Inter in `index.html`. This avoids adding `@fontsource/*` packages while keeping font loading simple.

Alternatives considered:
- **CSS Modules**: More verbose, no utility composability.
- **Styled Components / Emotion**: Runtime CSS-in-JS adds unnecessary complexity for a Tailwind-first project.

### 4. Product images: Unsplash Source URLs with deterministic seeds

Each mock product uses a deterministic `https://images.unsplash.com/photo-{id}?w=600&q=80` URL with a known Unsplash photo ID. This guarantees images load reliably without an Unsplash API key, avoids broken URLs from randomised seeds, and does not require any asset files in the repo.

Alternatives considered:
- **Picsum Photos**: Simpler URLs but category-agnostic; fashion/electronics products benefit from semantically matching images.
- **Local SVG placeholders**: Look placeholder-ish; the brief explicitly forbids this aesthetic.

### 5. Pricing logic: Pure utility functions

All calculations live in `src/utils/pricing.ts`:
- `calcSubtotal(items)` — sum of `price × quantity` for all cart items.
- `calcDelivery(subtotal, coupon)` — ₹49 flat; waived if FREESHIP coupon applied or subtotal ≥ ₹999.
- `calcDiscount(subtotal, coupon)` — handles flat, percentage (with cap), and free-shipping types.
- `calcTotal(subtotal, discount, delivery)` — final amount.
- `formatINR(amount)` — formats a number as `₹1,299`.

Components call these functions; they never duplicate the logic inline.

### 6. Animation: Motion (`motion/react`)

Motion is used for:
- Staggered product card entrance using `motion.div` with `variants` + `staggerChildren`.
- Cart item removal using `AnimatePresence` + exit animation.
- Checkout step transition using `AnimatePresence` with slide/fade.
- Success checkmark using `motion.path` with `pathLength` spring animation.
- Button tap/hover via `whileHover` / `whileTap` on `motion.button`.

`prefers-reduced-motion` is respected by conditionally setting `duration: 0` when the CSS media query matches, using a small `useReducedMotion` hook.

### 7. Form validation: Inline, controlled React state

Address and payment forms are fully controlled components. Validation runs on `onBlur` per field and on submit. No external form library is introduced — a small `validate.ts` utility returns a `Record<string, string>` errors object, keeping logic testable in isolation.

Alternatives considered:
- **React Hook Form**: Would simplify form wiring, but adds a dependency. For seven address fields and a few payment inputs the overhead is not justified.
- **Zod**: Good for schema validation; acceptable to add if complexity grows, but unnecessary here.

### 8. Mock data: Static TypeScript modules

Products, coupons, and their TypeScript types live in `src/data/` and `src/types/`. No fetch calls, no JSON files that require import assertions — just typed ES module exports. This keeps the data co-located with its type contracts and tree-shakeable.

## Risks / Trade-offs

- **Unsplash image availability**: Individual Unsplash photo IDs can be removed. Mitigation: use well-known, long-stable photo IDs and add an `onError` fallback to a local color-block placeholder.
- **LocalStorage quota**: Cart data is small (< 10 KB for realistic usage) so quota exhaustion is not a realistic risk.
- **No payment security theater**: The payment form accepts any dummy input. This is intentional per the assignment; a note in the README and inline in the UI makes the simulation explicit.
- **Bundle size**: Motion adds ~30 KB gzipped. Acceptable for an assignment; in production a code-split approach would isolate it to pages that need it.

## Migration Plan

1. Run `npm create vite@latest . -- --template react-ts` in the project root.
2. Install all dependencies listed in the proposal.
3. Configure Tailwind, fonts, and router.
4. Build data layer, store, and utilities.
5. Build pages and components in the order: ProductListing → ShoppingBag → Coupons → Checkout → OrderSuccess.
6. Run `npm run build`; fix any TypeScript or Tailwind errors.
7. Verify the full user journey manually.
8. Write README.

Rollback: the project has no existing code, so no rollback concerns apply.

## Open Questions

None — all decisions needed for task breakdown have been resolved above.

## Additional Decisions (Added Post-Review)

### 9. Free-delivery threshold calculation

`calcDelivery` returns ₹49 when subtotal < ₹999 and ₹0 otherwise (or when FREESHIP is applied). A companion exported function `calcFreeDeliveryShortfall(subtotal)` returns `Math.max(0, 999 - subtotal)`. The bag page calls this directly — no component computes it inline. When the return value is > 0, the UI renders the nudge string.

### 10. COD ₹5,000 restriction

`validatePayment` accepts the final payable amount as a parameter. When the selected method is COD and `total > 5000`, it returns an error on the `method` field. The `PaymentSelector` component reads this error and renders the COD option as visually disabled with the explanation text. This keeps the rule in the validation layer, not in the component.

### 11. Mock saved address

The store's `checkout` slice initialises with a hard-coded mock address object (name, phone, email, street, city, state, PIN). The checkout page renders this as a read-only address card. An "Edit" button switches the card to an editable form backed by the same slice fields. "Add new address" clears all slice fields and shows the blank form. Neither action persists beyond the session — there is no address book.

### 12. Card input masking and network detection

Card number input uses an `onInput` handler that strips non-digits and re-inserts spaces after every fourth digit, capping at 19 characters (16 digits + 3 spaces). Network detection reads the first 1–6 digits: Visa starts with 4, Mastercard with 51–55 or 2221–2720, RuPay with 60/65/81/82. The detected network is stored in component state only (not the global store) and shown as a badge beside the input. No library is added for this — a small inline function is sufficient.

### 13. UPI app-option selection behaviour

The UPI section renders three app buttons (Google Pay, PhonePe, Paytm) and a text input for manual UPI ID entry. Selecting an app button pre-fills the input with a placeholder (e.g., `yourname@okaxis`) to demonstrate selection — the user can override it. Selecting an app clears any manually typed ID and vice versa. The validation rule is: the input must be non-empty and contain exactly one `@` character. The app-selection state is component-local; only the final UPI ID string is stored in the global `checkout` slice.

### 14. Coupon apply → navigate back to bag

After `applyCoupon` is called successfully, `useNavigate` from React Router redirects to `/bag`. This is handled in the `Coupons` page component, not in the store. The store updates first; navigation is a side effect triggered in the React component's apply handler.

### 15. Duplicate-submission guard

The checkout page holds a `isSubmitting` boolean in component state. When Pay is clicked: (1) `isSubmitting` is set to `true`, (2) the Pay button's `onClick` is wrapped in a guard that returns early if `isSubmitting` is already true, (3) after the 1.5 s mock delay and `setOrder`, `navigate` is called. The button also receives `disabled={isSubmitting}`. This prevents double-tap without any library.

### 16. Page-folder architecture

Each major page has its own folder under `src/pages/`, a main component that primarily composes page-local components, and a `components/` directory. Add a page-local `hooks/` directory when complex page-specific stateful logic needs extraction; simple pages do not need unnecessary hooks.

```
src/pages/
  ProductListing/
    ProductListing.tsx
    components/
    hooks/useProductFilters.ts
  ShoppingBag/
    ShoppingBag.tsx
    components/
    hooks/useShoppingBag.ts
  Coupons/
    Coupons.tsx
    components/
    hooks/useCoupons.ts
  Checkout/
    Checkout.tsx
    components/
    hooks/useCheckout.ts
  OrderSuccess/
    OrderSuccess.tsx
    components/
```

Rules:
- Main page components compose smaller page components and keep JSX and state orchestration focused; avoid giant TSX files, excessive prop drilling, and unnecessary component fragmentation.
- Page-specific components stay inside that page's `components/` directory. Only components genuinely reused across pages belong in `src/components/`.
- Props are strongly typed throughout.
- Shared business logic lives in pure utilities and domain state/mutations live in Zustand. Page hooks coordinate complex page-specific state and call those shared layers rather than duplicating business rules.
- This structure applies consistently to ProductListing, ShoppingBag, Coupons, Checkout, and OrderSuccess.

### 17. Deployment

The project is deployed as a static Vite build. `npm run build` outputs to `dist/`. The `dist/` directory is deployed to Vercel (preferred) or Netlify via their respective CLI or GitHub integration. For Vercel: `vercel --prod`. For Netlify: `netlify deploy --prod --dir dist`. No environment variables or server-side configuration are needed. A `vercel.json` with `{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}` is added to handle client-side routing correctly on Vercel.
