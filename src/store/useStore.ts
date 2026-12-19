import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type {
  CartItem,
  Coupon,
  Address,
  PaymentMethodType,
  PaymentDetails,
  Order,
  Product,
  ProductVariant,
} from "../types";
import { COUPONS } from "../data/coupons";
import { calcSubtotal } from "../utils/pricing";
import { getCouponEligibility, isCouponExpired } from "../utils/coupons";
import { sanitizeOrderForPersistence } from "../utils/order";

// ─── Mock saved address (pre-filled in checkout) ──────────────────────────────

const MOCK_SAVED_ADDRESS: Address = {
  fullName: "Riya Sharma",
  phone: "9876543210",
  email: "riya.sharma@example.com",
  street: "42, Koramangala 5th Block",
  city: "Bengaluru",
  state: "Karnataka",
  pin: "560095",
};

// ─── Coupon application result ────────────────────────────────────────────────

export type CouponApplyResult =
  | { ok: true; coupon: Coupon }
  | { ok: false; error: string };

// ─── Store shape ──────────────────────────────────────────────────────────────

interface CartSlice {
  items: CartItem[];
  addItem: (product: Product, variant: ProductVariant | null) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateVariant: (cartItemId: string, variant: ProductVariant) => void;
  clearCart: () => void;
  totalItemCount: () => number;
}

interface CouponSlice {
  activeCoupon: Coupon | null;
  applyCoupon: (code: string, subtotal: number) => CouponApplyResult;
  removeCoupon: () => void;
}

interface CheckoutSlice {
  address: Address;
  paymentMethod: PaymentMethodType | null;
  paymentDetails: PaymentDetails | null;
  setAddress: (address: Address) => void;
  setPaymentMethod: (method: PaymentMethodType) => void;
  setPaymentDetails: (details: PaymentDetails) => void;
  resetCheckout: () => void;
}

interface OrderSlice {
  completedOrder: Order | null;
  setOrder: (order: Order) => void;
  clearOrder: () => void;
}

export type StoreState = CartSlice & CouponSlice & CheckoutSlice & OrderSlice;

// ─── Store factory ────────────────────────────────────────────────────────────

/**
 * Build a unique cart-entry ID from a product and its selected variant.
 * Products without variants share one entry per product.
 */
function cartEntryId(productId: string, variantId: string | null): string {
  return variantId ? `${productId}__${variantId}` : productId;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // ── Cart ──────────────────────────────────────────────────────────────

      items: [],

      addItem(product, variant) {
        const entryId = cartEntryId(product.id, variant?.id ?? null);
        const existing = get().items.find((i) => i.id === entryId);

        if (existing) {
          // Same product + same variant → increment quantity
          set((s) => ({
            items: s.items.map((i) =>
              i.id === entryId ? { ...i, quantity: i.quantity + 1 } : i,
            ),
          }));
        } else {
          const newItem: CartItem = {
            id: entryId,
            product,
            selectedVariant: variant,
            quantity: 1,
          };
          set((s) => ({ items: [...s.items, newItem] }));
        }
      },

      removeItem(cartItemId) {
        set((s) => ({
          items: s.items.filter((i) => i.id !== cartItemId),
        }));
        // If removing an item makes the applied coupon ineligible, drop it
        const remaining = get().items;
        const coupon = get().activeCoupon;
        if (coupon) {
          const newSubtotal = calcSubtotal(remaining);
          if (!getCouponEligibility(coupon, newSubtotal).eligible) {
            set({ activeCoupon: null });
          }
        }
      },

      updateQuantity(cartItemId, quantity) {
        // Clamp to minimum of 1; ignore invalid inputs
        const safeQty = Math.max(1, Math.floor(quantity));
        set((s) => ({
          items: s.items.map((i) =>
            i.id === cartItemId ? { ...i, quantity: safeQty } : i,
          ),
        }));
        // Re-validate the active coupon — a quantity decrease may drop the
        // subtotal below the coupon's minOrder threshold.
        const coupon = get().activeCoupon;
        if (coupon) {
          const newSubtotal = calcSubtotal(get().items);
          if (!getCouponEligibility(coupon, newSubtotal).eligible) {
            set({ activeCoupon: null });
          }
        }
      },

      updateVariant(cartItemId, variant) {
        set((s) => {
          const target = s.items.find((i) => i.id === cartItemId);
          if (!target) return {};

          const newEntryId = cartEntryId(target.product.id, variant.id);

          // If the new variant already has a cart entry, merge quantities
          const duplicate = s.items.find(
            (i) => i.id === newEntryId && i.id !== cartItemId,
          );

          if (duplicate) {
            return {
              items: s.items
                .filter((i) => i.id !== cartItemId)
                .map((i) =>
                  i.id === newEntryId
                    ? { ...i, quantity: i.quantity + target.quantity }
                    : i,
                ),
            };
          }

          return {
            items: s.items.map((i) =>
              i.id === cartItemId
                ? { ...i, id: newEntryId, selectedVariant: variant }
                : i,
            ),
          };
        });
      },

      clearCart() {
        set({ items: [], activeCoupon: null });
      },

      totalItemCount() {
        return get().items.reduce((acc, i) => acc + i.quantity, 0);
      },

      // ── Coupon ────────────────────────────────────────────────────────────

      activeCoupon: null,

      applyCoupon(code, subtotal) {
        const normalised = code.trim().toUpperCase();
        const coupon = COUPONS.find((c) => c.code === normalised);

        if (!coupon) {
          return {
            ok: false,
            error: `"${normalised}" is not a valid coupon code`,
          };
        }

        const eligibility = getCouponEligibility(coupon, subtotal);
        if (eligibility.reason === "expired") {
          return { ok: false, error: `${coupon.code} has expired` };
        }

        if (eligibility.reason === "minimum") {
          return {
            ok: false,
            error: `Add ₹${eligibility.shortfall.toLocaleString("en-IN")} more to use ${coupon.code} (minimum ₹${coupon.minOrder.toLocaleString("en-IN")})`,
          };
        }

        if (get().activeCoupon?.code === coupon.code) {
          return {
            ok: false,
            error: `${coupon.code} is already applied`,
          };
        }

        set({ activeCoupon: coupon });
        return { ok: true, coupon };
      },

      removeCoupon() {
        set({ activeCoupon: null });
      },

      // ── Checkout ──────────────────────────────────────────────────────────

      address: MOCK_SAVED_ADDRESS,
      paymentMethod: null,
      paymentDetails: null,

      setAddress(address) {
        set({ address });
      },

      setPaymentMethod(method) {
        // Switching method clears stale payment details
        set({ paymentMethod: method, paymentDetails: null });
      },

      setPaymentDetails(details) {
        set({ paymentDetails: details });
      },

      resetCheckout() {
        set({
          address: MOCK_SAVED_ADDRESS,
          paymentMethod: null,
          paymentDetails: null,
        });
      },

      // ── Order ─────────────────────────────────────────────────────────────

      completedOrder: null,

      setOrder(order) {
        set({
          completedOrder: sanitizeOrderForPersistence(order),
          items: [],
          activeCoupon: null,
          address: MOCK_SAVED_ADDRESS,
          paymentMethod: null,
          paymentDetails: null,
        });
      },

      clearOrder() {
        set({ completedOrder: null });
      },
    }),

    {
      name: "quickeee-store",
      storage: createJSONStorage(() => localStorage),
      // Only persist cart, coupon and order across sessions.
      // Checkout state (address, payment) is intentionally session-only.
      partialize: (state) => ({
        items: state.items,
        activeCoupon: state.activeCoupon,
        completedOrder: state.completedOrder
          ? sanitizeOrderForPersistence(state.completedOrder)
          : null,
      }),
      version: 1,
      migrate: (persistedState) => {
        const persisted = persistedState as Partial<StoreState>;
        return {
          items: persisted.items ?? [],
          activeCoupon: persisted.activeCoupon ?? null,
          completedOrder: persisted.completedOrder
            ? sanitizeOrderForPersistence(persisted.completedOrder)
            : null,
        };
      },
      // Drop any hydrated coupon that is now expired or structurally invalid.
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const c = state.activeCoupon;
        if (c) {
          const stillValid = COUPONS.find((k) => k.code === c.code);
          if (!stillValid || isCouponExpired(stillValid)) {
            state.activeCoupon = null;
          }
        }
      },
    },
  ),
);
