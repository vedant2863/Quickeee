// ─── Product ──────────────────────────────────────────────────────────────────

export type ProductBadge = 'BESTSELLER' | 'NEW' | 'TRENDING'

export interface ProductVariant {
  id: string
  label: string        // e.g. "S", "M", "L", "Red", "Blue"
  type: 'size' | 'color' | 'flavor' | 'other'
  inStock: boolean
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  description: string
  price: number        // current selling price in ₹
  mrp: number          // maximum retail price (original price) in ₹
  image: string        // Unsplash URL
  variants: ProductVariant[]
  badge?: ProductBadge
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  id: string            // unique cart entry id (productId + variantId)
  product: Product
  selectedVariant: ProductVariant | null
  quantity: number
}

// ─── Coupon ───────────────────────────────────────────────────────────────────

export type CouponType = 'flat' | 'percentage' | 'freeship'

export interface Coupon {
  code: string
  title: string
  description: string
  type: CouponType
  value: number           // ₹ for flat, % for percentage, 0 for freeship
  maxDiscount?: number    // cap in ₹ for percentage coupons
  minOrder: number        // minimum cart subtotal to be eligible
  expiryDate: string      // ISO date string e.g. "2025-12-31"
  isExpired: boolean
}

// ─── Address ──────────────────────────────────────────────────────────────────

export interface Address {
  fullName: string
  phone: string
  email: string
  street: string
  city: string
  state: string
  pin: string
}

// ─── Payment ──────────────────────────────────────────────────────────────────

export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'cod'

export interface UpiDetails {
  method: 'upi'
  appOption: 'gpay' | 'phonepe' | 'paytm' | 'manual' | null
  upiId: string
}

export interface CardDetails {
  method: 'card'
  number: string       // raw digits only, displayed grouped in fours
  expiry: string       // MM/YY
  cvv: string
  nameOnCard: string
  network: 'visa' | 'mastercard' | 'rupay' | 'unknown'
}

export interface NetBankingDetails {
  method: 'netbanking'
  bank: string         // e.g. "HDFC Bank"
}

export interface CodDetails {
  method: 'cod'
}

export type PaymentDetails = UpiDetails | CardDetails | NetBankingDetails | CodDetails

// ─── Order ────────────────────────────────────────────────────────────────────

export type OrderStatus = 'paid' | 'cod_pending'

export interface OrderItem {
  productId: string
  name: string
  brand: string
  image: string
  variantLabel: string | null
  quantity: number
  price: number
  mrp: number
}

export interface Order {
  id: string               // e.g. "QK-A1B2C3D4"
  createdAt: string        // ISO datetime string
  items: OrderItem[]
  address: Address
  paymentMethod: PaymentMethodType
  paymentDetails: PaymentDetails
  subtotal: number
  mrpTotal: number
  productDiscount: number
  couponCode: string | null
  couponDiscount: number
  delivery: number
  total: number
  status: OrderStatus
  estimatedDelivery: string  // ISO date string
}
