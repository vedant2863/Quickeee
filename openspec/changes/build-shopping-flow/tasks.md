# Tasks

## 0. Git Setup

- [x] 0.1 Run `git status` and confirm the working tree is clean before starting any work; create and checkout branch `feat/quickeee-ecommerce-checkout` and verify it is the active branch with `git branch`.
- [x] 0.2 Verify `.gitignore` excludes `node_modules/`, `dist/`, `.env`, and `*.local`; add any missing entries; commit: `chore(git): configure gitignore for node project`.

## 1. Project Setup and Design System

- [x] 1.1 Run `npm create vite@latest . -- --template react-ts` in the project root and verify `package.json`, `vite.config.ts`, `src/main.tsx`, and `src/App.tsx` exist.
- [x] 1.2 Install runtime dependencies — `react-router-dom`, `zustand`, `motion`, `lucide-react` — and verify `npm install` completes without errors.
- [x] 1.3 Install and initialise Tailwind CSS (`tailwindcss`, `postcss`, `autoprefixer`); create `tailwind.config.js` with custom color tokens: `primary: #D9FF43`, `pink: #FF83B7`, `orange: #FF7043`, `lavender: #B8A3FF`, `sky: #8EDFFF`, `bg: #F8F7F0`; verify Tailwind classes compile.
- [x] 1.4 Add Google Fonts CDN links to `index.html` for Space Grotesk and Inter; verify both fonts render in the browser.
- [x] 1.5 Set up `src/App.tsx` with `BrowserRouter` and five `<Route>` entries (`/`, `/bag`, `/coupons`, `/checkout`, `/order-success`); verify the dev server starts at `localhost:5173` with no console errors.
- [x] 1.6 Create `src/types/index.ts` with interfaces: `Product`, `ProductVariant`, `CartItem`, `Coupon`, `CouponType`, `Address`, `PaymentMethod`, `Order`; verify `tsc --noEmit` passes.
- [x] 1.7 Commit scaffold: `chore(project): initialize vite react typescript application` — stage only config and scaffold files.

## 2. Data Layer and Utilities

- [x] 2.1 Create `src/data/products.ts` with at least 12 typed `Product` objects covering ≥4 categories, deterministic Unsplash photo URLs, variant arrays where applicable, badges, current prices, and MRP (original price) where applicable; verify every product matches the `Product` interface.
- [x] 2.2 Create `src/data/coupons.ts` with the five coupons: `QUICK10` (10% off), `FIRST100` (₹100 flat), `VIBE20` (20% off, min ₹500, cap ₹300), `SAVE150` (₹150 flat), `FREESHIP` (free delivery); each with a code, title, description, minimum order value, and expiry date; verify each matches the `Coupon` interface.
- [x] 2.3 Create `src/utils/pricing.ts` with: `calcSubtotal`, `calcMRP`, `calcProductDiscount`, `calcDelivery`, `calcDiscount`, `calcTotal`, `calcFreeDeliveryShortfall`, and `formatINR`; verify correct outputs for hand-checked inputs including the free-delivery threshold and COD cap logic.
- [x] 2.4 Create `src/utils/validate.ts` with `validateAddress` and `validatePayment` (accepts payable amount for COD ₹5,000 check); verify: missing fields, non-10-digit phone, invalid email, COD over ₹5,000, missing UPI ID, missing card fields, and no bank selected all produce correct error strings.
- [x] 2.5 Create `src/utils/order.ts` with `generateOrderId` (returns `QK-XXXXXXXX` format) and `calcEstimatedDelivery` (3–5 business days); verify both return correctly shaped values.
- [x] 2.6 Commit: `docs(data): add typescript interfaces and mock product coupon and pricing data`.

## 3. Zustand Store

- [x] 3.1 Create `src/store/useStore.ts` with a Zustand store using `persist` middleware. Slices: `cart` (items, addItem, removeItem, updateQuantity, updateVariant, clearCart), `coupon` (activeCoupon, applyCoupon, removeCoupon — persist this slice), `checkout` (address initialised with mock saved address, paymentMethod, paymentDetails), `order` (completedOrder, setOrder, clearOrder — persist this slice). Persist `cart`, `coupon`, and `order` to LocalStorage.
- [x] 3.2 Verify: adding an item and refreshing retains it; adding the same product+variant twice increments quantity; applying a coupon and refreshing retains the coupon.
- [x] 3.3 Commit: `feat(store): implement zustand cart coupon and order store with localstorage persistence`.

## 4. Shared Components

- [x] 4.1 Create `src/components/Navbar.tsx` with Quickeee logo, bag icon with live cart-count badge, and navigation links; verify badge reflects total cart item count.
- [x] 4.2 Create `src/components/Footer.tsx` with minimal branding; verify it renders without TypeScript errors.
- [x] 4.3 Create `src/components/Toast.tsx` accepting a message prop; auto-dismisses after 3 s with a fade-out animation; verify it appears and disappears when triggered.
- [x] 4.4 Create `src/components/EmptyState.tsx` accepting `title`, `description`, and optional `action` props; verify it renders correctly with and without the action button.
- [x] 4.5 Create `src/components/PriceSummary.tsx` displaying five lines: total MRP, product discount, coupon discount, delivery fee, and payable amount; consuming the store via pricing utilities; verify all values are non-negative and sum correctly.
- [x] 4.6 Commit: `feat(components): add shared navbar footer toast empty-state and price-summary components`.

## 5. Product Listing Page

- [x] 5.1 Create `src/pages/ProductListing/` folder with `ProductListing.tsx` as the composing entry point, a `components/` subfolder, and a `hooks/` subfolder; replace the existing placeholder `src/pages/ProductListing.tsx` file. The main component renders HeroSection, ProductToolbar, CategoryFilter, and ProductGrid.
- [x] 5.2 Create `ProductCard.tsx` inside `src/pages/ProductListing/components/` showing: product image (with `onError` fallback), brand, name, current price, MRP struck through, computed discount percentage, badge, variant selector buttons, and an Add to Bag button; verify no `any` types.
- [x] 5.3 Implement skeleton loading state in `ProductSkeleton.tsx`; show skeleton placeholder cards on initial load via a brief simulated delay flag; verify skeletons appear on first render.
- [x] 5.4 Create `useProductFilters.ts` in `hooks/`; implement search (case-insensitive name match), category filter, and sort (Low to High, High to Low, Highest Discount); verify the hook returns the correctly filtered and sorted list for all combinations.
- [x] 5.5 Wire `useProductFilters` into `ProductGrid.tsx`; verify typing in SearchBar hides non-matching products and shows `EmptyState` when nothing matches.
- [x] 5.6 Wire category filtering via `CategoryFilter.tsx`; verify selecting a chip shows only matching products and "All" restores the full list.
- [x] 5.7 Wire price and discount sorting via `SortDropdown.tsx` inside `ProductToolbar.tsx`; verify each sort order produces the correct sequence.
- [x] 5.8 Implement variant selection guard in `VariantSelector.tsx` / `AddToBagButton.tsx`; add-to-bag is blocked and shows an inline prompt when a product has variants and none is selected; verify the item is not added in this case.
- [x] 5.9 Implement Add to Bag in `AddToBagButton.tsx`: calls `addItem` in the store, the Navbar badge increments, a `Toast` appears; verify cart count increases and toast message is shown.
- [x] 5.10 Add Motion staggered entrance animation to `ProductGrid.tsx` using `variants` + `staggerChildren`; verify animation plays on initial load and respects `prefers-reduced-motion`.
- [x] 5.11 Commit: `feat(products): implement responsive product listing with search filter sort and add-to-bag`.

## 6. Shopping Bag Page

- [x] 6.1 Create `src/pages/ShoppingBag/ShoppingBag.tsx` as the page composition entry point, with page-local `components/` and `hooks/useShoppingBag.ts`; compose the cart item list, `PriceSummary`, free-delivery nudge, coupon section, Continue Shopping link, and Proceed to Checkout button.
- [x] 6.2 Create `src/pages/ShoppingBag/components/CartItem.tsx` with: product image, name, variant display, unit price, quantity increment/decrement (min 1), variant-change selector, and remove button; keep this page-specific component out of `src/components/` and verify decrement at 1 does not go below 1.
- [x] 6.3 Implement free-delivery nudge: when `calcFreeDeliveryShortfall(subtotal) > 0`, show "Add ₹X more for free delivery"; verify it disappears once subtotal reaches ₹999.
- [x] 6.4 Implement coupon section: show a "View Coupons" link when no coupon is applied; show the applied coupon code and a "Remove" button when a coupon is active; verify both states render correctly.
- [x] 6.5 Wrap the cart item list in `AnimatePresence` for removal animation; verify the exit animation plays when an item is removed.
- [x] 6.6 Show `EmptyState` when cart is empty with Continue Shopping link to `/`; verify it renders after all items are removed.
- [x] 6.7 Verify all five price summary lines update immediately when quantity or variant changes.
- [x] 6.8 Commit: `feat(cart): implement shopping bag with quantity controls variant editing price summary and free delivery nudge`.

## 7. Coupon Engine Page

- [x] 7.1 Create `src/pages/Coupons/Coupons.tsx` as a composition entry point with page-local `components/` and `hooks/`; render Available and Unavailable coupon sections, a code-entry input field, and an Apply button.
- [x] 7.2 Create `src/pages/Coupons/components/CouponCard.tsx` showing: code, title, description, minimum order, expiry date, discount terms, Apply/Remove button; mark expired coupons visually; verify all five coupon types render correctly.
- [x] 7.3 Implement the Available/Unavailable split using page-local `src/pages/Coupons/hooks/useCoupons.ts` for complex page state; keep coupon eligibility and shortfall business rules in utilities. A coupon is Available when the cart subtotal meets its minimum and it is not expired; verify the sections show the correct shortfall ("Add ₹X more to unlock") or expiry reason.
- [x] 7.4 Implement Apply action: validates eligibility, calls `applyCoupon`, then navigates to `/bag`; verify the user lands on the bag with the discount reflected in `PriceSummary`.
- [x] 7.5 Implement eligibility errors for the code-entry input: expired code, minimum not met, unrecognised code — verify all three show distinct inline messages.
- [x] 7.6 Implement Remove: calls `removeCoupon`; verify discount disappears from `PriceSummary`.
- [x] 7.7 Commit: `feat(coupons): implement coupon listing available unavailable split validation and apply navigation`.

## 8. Checkout and Payment Page

- [x] 8.1 Create `src/pages/Checkout/Checkout.tsx` as a composition entry point with page-local `components/` and `hooks/useCheckout.ts`; compose the address, payment, and order-summary components with headline "ALMOST YOURS.", redirect logic (empty cart → `/`), and Pay button.
- [x] 8.2 Implement mock saved address: initialise checkout store slice with a hard-coded address; display it as a read-only card with "Edit" and "Add new address" options; verify both switches work (edit shows filled form, add new shows blank form).
- [x] 8.3 Create `src/pages/Checkout/components/AddressForm.tsx` with controlled inputs for all seven fields; wire `validateAddress` on blur and on submit; verify all seven validation rules fire correctly.
- [x] 8.4 Implement UPI payment UI in page-local components under `src/pages/Checkout/components/`: three app buttons (Google Pay, PhonePe, Paytm) + UPI ID input; selecting an app pre-fills the input; typing clears the app selection; validate `@` format; verify mutual exclusivity and format error.
- [x] 8.5 Implement Card payment UI in page-local components under `src/pages/Checkout/components/`: card number input with live four-digit grouping (spaces inserted automatically), network detection badge (Visa/Mastercard/RuPay from prefix), expiry (MM/YY), CVV, name on card; verify grouping, detection, and all required fields.
- [x] 8.6 Implement Net Banking UI in page-local components under `src/pages/Checkout/components/`: at least five popular bank quick-pick buttons + a full bank dropdown or searchable list; verify selecting from either sets the bank and clears the other.
- [x] 8.7 Implement COD: disabled with explanation when payable amount > ₹5,000; selectable with no extra input when ≤ ₹5,000; verify the threshold enforces correctly.
- [x] 8.8 Implement Pay button: label shows "Pay ₹X" with the exact payable amount; `disabled` until address and payment are both valid; `isSubmitting` guard blocks double-taps; verify the button is disabled with an incomplete form and enabled with a valid one.
- [x] 8.9 Implement responsive order summary: side panel on desktop (≥1024px), sticky summary element on mobile; verify layout in both viewport sizes.
- [x] 8.10 Implement mock payment simulation: on valid Pay click, set `isSubmitting = true`, wait 1.5 s, call `setOrder` with generated order ID, cart snapshot, address, payment method, totals, and estimated delivery datetime; navigate to `/order-success`; verify the order object in the store after placement.
- [x] 8.11 Commit: `feat(checkout): implement address validation mock payment methods pay button and order placement`.

## 9. Order Confirmation Page

- [x] 9.1 Create `src/pages/OrderSuccess/OrderSuccess.tsx` as a composition entry point with page-local `components/`, headline "IT'S YOURS!", redirect logic (no completed order → `/`), and full order detail display.
- [x] 9.2 Implement the page-local `SuccessCheckmark` component with `motion.path` and `pathLength` spring from 0 to 1; verify animation plays on mount within 2 s.
- [x] 9.3 Display all required order fields in page-local order-detail components: order ID, order date and time, payment method, payment status ("Paid" or "COD"), ordered products with variant and quantity, delivery address, final amount paid, estimated delivery date; verify every field matches what was stored at checkout.
- [x] 9.4 Implement Continue Shopping: calls `clearCart` and `clearOrder`, navigates to `/`; verify both store slices are empty after clicking.
- [ ] 9.5 (Optional) Implement mock failure path: if UPI ID is `fail@upi`, show a failure screen after the simulated delay with a "Retry" button that returns to checkout with form data intact; mark this task skipped if time does not allow.
- [x] 9.6 Commit: `feat(orders): implement order confirmation with animated checkmark date time and accurate order details`.

## 10. Responsive Design and Animations

- [ ] 10.1 Verify product grid: 1 column on mobile (<640px), 2 on tablet (640–1024px), 3–4 on desktop; fix any horizontal overflow.
- [ ] 10.2 Verify checkout: address and order summary stack vertically on mobile, side-panel layout on desktop.
- [ ] 10.3 Verify shopping bag: item list and price summary stack vertically on mobile.
- [ ] 10.4 Verify Navbar: no overflow, tap targets ≥44px on mobile.
- [ ] 10.5 Verify coupon page: Available/Unavailable sections stack legibly on all breakpoints.
- [ ] 10.6 Apply Gen-Z design language: Space Grotesk oversized headlines, acid-green (`#D9FF43`) CTAs, colorful badges (pink, orange, lavender), generous whitespace; verify no gray monotone sections remain.
- [ ] 10.7 Add `whileHover` / `whileTap` to all primary action buttons; verify interactions on desktop and touch.
- [ ] 10.8 Verify all animations respect `prefers-reduced-motion` (use a `useReducedMotion` hook that sets duration to 0 when the media query is active).
- [ ] 10.9 Commit: `style(ui): apply responsive layout polish motion animations and gen-z design language`.

## 11. Build Verification and Quality Gates

- [ ] 11.1 Run `npm run build` and confirm exit code 0 with no TypeScript or Vite errors; fix any that appear.
- [ ] 11.2 Run `grep -r ": any" src/` and resolve any hits; verify no `any` types remain.
- [ ] 11.3 Manually walk the full user journey: open `/` → add items → go to `/bag` → adjust quantity → change variant → apply VIBE20 via `/coupons` → proceed to `/checkout` → fill address → select card → verify Pay button shows correct amount → place order → verify `/order-success` shows all correct details.
- [ ] 11.4 Verify LocalStorage persistence: add items, apply coupon, refresh — confirm cart and coupon are intact.
- [ ] 11.5 Verify free-delivery nudge: cart below ₹999 shows nudge; cart at ₹999+ shows free delivery confirmed.
- [ ] 11.6 Verify COD ₹5,000 limit: build a cart over ₹5,000 and confirm COD is disabled with the explanation.
- [ ] 11.7 Verify empty-cart redirect: navigate directly to `/checkout` and `/order-success` with an empty cart and confirm redirects to `/`.
- [ ] 11.8 Verify no broken image URLs: all 12+ product images load in the browser.
- [ ] 11.9 Commit: `build(verify): confirm production build passes type checks and full journey works`.

## 12. README, Deployment, and Submission Prep

- [ ] 12.1 Write `README.md` with: project overview, features list, tech stack, installation steps, folder structure, screenshots section (placeholder), architecture explanation including the page-folder, page-local components/hooks, shared-component, utilities, and Zustand conventions, local development instructions, deployment instructions, and a note that payment is simulated and no real data is collected; verify the installation steps work as written.
- [ ] 12.2 Add `vercel.json` (or `netlify.toml`) for client-side routing rewrites; verify the deployed build serves all five routes correctly.
- [ ] 12.3 Deploy to Vercel or Netlify; record the live URL; add it to README.
- [ ] 12.4 Take screenshots of all five screens at both mobile and desktop widths; add to README screenshots section.
- [ ] 12.5 Record a 1–2 minute screen recording of the complete flow (listing → bag → coupons → checkout → order success).
- [ ] 12.6 Write a short thought-process section in README (or a separate `THOUGHT_PROCESS.md`): design direction, key decisions, trade-offs, and what you'd improve with more time.
- [ ] 12.7 Commit: `docs(readme): document setup architecture features deployment and thought process`.
- [ ] 12.8 Inspect `git log --oneline` and verify the commit history tells a coherent story; confirm the working tree is clean.

## Workflow follow-up

- Archive the OpenSpec change once the implementation is accepted: `openspec instructions apply --change "build-shopping-flow" --json`.
- Push the branch to GitHub (`git push -u origin feat/quickeee-ecommerce-checkout`) only after explicit approval.
- Submit the GitHub repo URL, live link, screen recording, and screenshots per the assignment instructions.
