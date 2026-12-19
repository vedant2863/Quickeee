import type { CartItem, Order, OrderItem, Address, PaymentMethodType, Coupon, OrderStatus } from '../types'
import { calcPriceSummary } from './pricing'

// ─── Order ID ─────────────────────────────────────────────────────────────────

/**
 * Generate a unique mock order ID in the format QK-XXXXXXXX.
 * Uses crypto.randomUUID when available; falls back to Math.random.
 */
export function generateOrderId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    // Take first 8 hex chars of a UUID (without the hyphens)
    return 'QK-' + crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()
  }
  // Fallback for environments without crypto
  const hex = Math.floor(Math.random() * 0xFFFFFFFF)
    .toString(16)
    .padStart(8, '0')
    .toUpperCase()
  return 'QK-' + hex
}

// ─── Estimated delivery ───────────────────────────────────────────────────────

/**
 * Return an ISO date string that is 3–5 business days from today.
 * Business days skip Saturday (6) and Sunday (0).
 */
export function calcEstimatedDelivery(): string {
  const target = new Date()
  let businessDaysAdded = 0
  // Always at least 3 business days, randomly up to 5
  const daysNeeded = 3 + Math.floor(Math.random() * 3) // 3, 4 or 5

  while (businessDaysAdded < daysNeeded) {
    target.setDate(target.getDate() + 1)
    const dow = target.getDay()
    if (dow !== 0 && dow !== 6) {
      businessDaysAdded++
    }
  }

  const year = target.getFullYear().toString().padStart(4, '0')
  const month = (target.getMonth() + 1).toString().padStart(2, '0')
  const day = target.getDate().toString().padStart(2, '0')
  return `${year}-${month}-${day}`
}

// ─── Order snapshot builder ───────────────────────────────────────────────────

/**
 * Build a complete Order object from checkout data.
 * Takes a cart snapshot — changes to the cart after this call don't affect the order.
 */
export function buildOrder(params: {
  items: CartItem[]
  address: Address
  paymentMethod: PaymentMethodType
  coupon: Coupon | null
}): Order {
  const { items, address, paymentMethod, coupon } = params

  const summary = calcPriceSummary(items, coupon)

  const orderItems: OrderItem[] = items.map((item) => ({
    productId: item.product.id,
    name: item.product.name,
    brand: item.product.brand,
    image: item.product.image,
    variantLabel: item.selectedVariant?.label ?? null,
    quantity: item.quantity,
    price: item.product.price,
    mrp: item.product.mrp,
  }))

  const status: OrderStatus = paymentMethod === 'cod' ? 'cod_pending' : 'paid'

  return {
    id: generateOrderId(),
    createdAt: new Date().toISOString(),
    items: orderItems,
    address: { ...address },
    paymentMethod,
    subtotal: summary.subtotal,
    mrpTotal: summary.mrpTotal,
    productDiscount: summary.productDiscount,
    couponCode: coupon?.code ?? null,
    couponDiscount: summary.couponDiscount,
    delivery: summary.delivery,
    total: summary.total,
    status,
    estimatedDelivery: calcEstimatedDelivery(),
  }
}

/**
 * Copy only fields intended for an order receipt into persisted order state.
 * This also strips payment fields from orders saved by older application versions.
 */
export function sanitizeOrderForPersistence(order: Order): Order {
  return {
    id: order.id,
    createdAt: order.createdAt,
    items: order.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      brand: item.brand,
      image: item.image,
      variantLabel: item.variantLabel,
      quantity: item.quantity,
      price: item.price,
      mrp: item.mrp,
    })),
    address: { ...order.address },
    paymentMethod: order.paymentMethod,
    subtotal: order.subtotal,
    mrpTotal: order.mrpTotal,
    productDiscount: order.productDiscount,
    couponCode: order.couponCode,
    couponDiscount: order.couponDiscount,
    delivery: order.delivery,
    total: order.total,
    status: order.status,
    estimatedDelivery: order.estimatedDelivery,
  }
}

// ─── Display helpers ──────────────────────────────────────────────────────────

/**
 * Format an ISO datetime string as "14 Jul 2025, 03:42 PM"
 */
export function formatOrderDateTime(isoString: string): string {
  return new Date(isoString).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

/**
 * Format an ISO date string as "14 Jul 2025"
 */
export function formatDeliveryDate(isoDateString: string): string {
  return new Date(isoDateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Human-readable payment method label.
 */
export function paymentMethodLabel(method: PaymentMethodType): string {
  const labels: Record<PaymentMethodType, string> = {
    upi: 'UPI',
    card: 'Credit / Debit Card',
    netbanking: 'Net Banking',
    cod: 'Cash on Delivery',
  }
  return labels[method] ?? method
}
