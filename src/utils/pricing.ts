import type { CartItem, Coupon } from '../types'
import { getCouponEligibility } from './coupons'

/** Free delivery threshold in ₹ */
export const FREE_DELIVERY_THRESHOLD = 999

/** Flat delivery charge in ₹ when below threshold */
export const DELIVERY_CHARGE = 49

/** COD maximum order value in ₹ */
export const COD_MAX_AMOUNT = 5000

// ─── Formatting ───────────────────────────────────────────────────────────────

/**
 * Format a number as Indian Rupees: ₹1,299
 * Uses Intl.NumberFormat for locale-correct grouping.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, amount))
}

// ─── Cart totals ───────────────────────────────────────────────────────────────

/**
 * Sum of (current price × quantity) for all cart items.
 * This is what the customer actually pays before coupon/delivery.
 */
export function calcSubtotal(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
}

/**
 * Sum of (MRP × quantity) for all cart items.
 * Displayed as the "Total MRP" line so the customer sees full savings.
 */
export function calcMRP(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + item.product.mrp * item.quantity, 0)
}

/**
 * Difference between total MRP and subtotal — the product-level saving.
 * Shown as "Product Discount" on the price summary.
 */
export function calcProductDiscount(items: CartItem[]): number {
  return Math.max(0, calcMRP(items) - calcSubtotal(items))
}

/**
 * Discount amount from an applied coupon.
 *
 * Rules:
 * - flat:       fixed value, never exceeds subtotal
 * - percentage: (value / 100) × subtotal, capped by maxDiscount when defined
 * - freeship:   returns 0 (delivery saving is handled in calcDelivery)
 *
 * Returns 0 if coupon is null, expired, or minOrder not met.
 */
export function calcDiscount(subtotal: number, coupon: Coupon | null): number {
  if (!coupon || !getCouponEligibility(coupon, subtotal).eligible) return 0

  switch (coupon.type) {
    case 'flat':
      return Math.min(coupon.value, subtotal)

    case 'percentage': {
      const raw = (coupon.value / 100) * subtotal
      const capped = coupon.maxDiscount !== undefined ? Math.min(raw, coupon.maxDiscount) : raw
      return Math.floor(capped) // whole rupees only
    }

    case 'freeship':
      return 0 // delivery waiver — not a subtotal discount

    default:
      return 0
  }
}

/**
 * Delivery charge.
 *
 * Free when:
 *   - subtotal >= FREE_DELIVERY_THRESHOLD, OR
 *   - an active FREESHIP coupon is applied (and not expired)
 *
 * Otherwise DELIVERY_CHARGE (₹49).
 */
export function calcDelivery(subtotal: number, coupon: Coupon | null): number {
  if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0
  if (
    coupon?.type === 'freeship' &&
    getCouponEligibility(coupon, subtotal).eligible
  ) {
    return 0
  }
  return DELIVERY_CHARGE
}

/**
 * How much more the customer needs to spend to get free delivery.
 * Returns 0 if already eligible.
 */
export function calcFreeDeliveryShortfall(subtotal: number): number {
  return Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)
}

/**
 * Final payable amount.
 *   total = subtotal - couponDiscount + delivery
 * Always >= 0.
 */
export function calcTotal(
  subtotal: number,
  couponDiscount: number,
  delivery: number,
): number {
  return Math.max(0, subtotal - couponDiscount + delivery)
}

// ─── Convenience bundle ───────────────────────────────────────────────────────

export interface PriceSummary {
  mrpTotal: number
  subtotal: number
  productDiscount: number
  couponDiscount: number
  delivery: number
  total: number
  freeDeliveryShortfall: number
}

/**
 * Compute all price lines in one call.
 * Components should use this rather than calling individual functions separately.
 */
export function calcPriceSummary(items: CartItem[], coupon: Coupon | null): PriceSummary {
  const mrpTotal = calcMRP(items)
  const subtotal = calcSubtotal(items)
  const productDiscount = calcProductDiscount(items)
  const couponDiscount = calcDiscount(subtotal, coupon)
  const delivery = calcDelivery(subtotal, coupon)
  const total = calcTotal(subtotal, couponDiscount, delivery)
  const freeDeliveryShortfall = calcFreeDeliveryShortfall(subtotal)

  return { mrpTotal, subtotal, productDiscount, couponDiscount, delivery, total, freeDeliveryShortfall }
}

// ─── Discount percentage helper ───────────────────────────────────────────────

/**
 * Compute the discount percentage for a product card label (e.g. "−28%").
 * Returns null if there's no MRP or MRP equals the selling price.
 */
export function calcDiscountPct(price: number, mrp: number): number | null {
  if (!mrp || mrp <= price) return null
  return Math.round(((mrp - price) / mrp) * 100)
}
