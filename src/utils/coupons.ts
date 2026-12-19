import type { Coupon } from '../types'

export type CouponEligibility =
  | { eligible: true; reason: null; shortfall: 0 }
  | { eligible: false; reason: 'expired'; shortfall: 0 }
  | { eligible: false; reason: 'minimum'; shortfall: number }

function localDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function isCouponExpired(
  coupon: Pick<Coupon, 'expiryDate' | 'isExpired'>,
  today = new Date(),
): boolean {
  if (coupon.isExpired || !/^\d{4}-\d{2}-\d{2}$/.test(coupon.expiryDate)) {
    return true
  }

  const [year, month, day] = coupon.expiryDate.split('-').map(Number)
  const expiry = new Date(year, month - 1, day)
  if (
    expiry.getFullYear() !== year ||
    expiry.getMonth() !== month - 1 ||
    expiry.getDate() !== day
  ) {
    return true
  }

  return coupon.expiryDate < localDateKey(today)
}

export function getCouponEligibility(
  coupon: Coupon,
  subtotal: number,
  today = new Date(),
): CouponEligibility {
  if (isCouponExpired(coupon, today)) {
    return { eligible: false, reason: 'expired', shortfall: 0 }
  }

  const shortfall = Math.max(0, coupon.minOrder - subtotal)
  if (shortfall > 0) {
    return { eligible: false, reason: 'minimum', shortfall }
  }

  return { eligible: true, reason: null, shortfall: 0 }
}
