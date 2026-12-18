import type { Coupon } from '../types'

// Expiry dates are set in the future so all coupons are valid out of the box.
// OLDCODE is the one intentionally expired coupon for testing the expired-state UI.

export const COUPONS: Coupon[] = [
  {
    code: 'QUICK10',
    title: '10% Off Everything',
    description: 'Get 10% off your entire order. No minimum required.',
    type: 'percentage',
    value: 10,
    maxDiscount: 500,
    minOrder: 0,
    expiryDate: '2026-12-31',
    isExpired: false,
  },
  {
    code: 'FIRST100',
    title: '₹100 Off Your Order',
    description: 'Flat ₹100 off. Perfect for your first Quickeee purchase.',
    type: 'flat',
    value: 100,
    minOrder: 299,
    expiryDate: '2026-12-31',
    isExpired: false,
  },
  {
    code: 'VIBE20',
    title: '20% Off (up to ₹300)',
    description: 'Big vibe, bigger savings. 20% off orders over ₹500, capped at ₹300.',
    type: 'percentage',
    value: 20,
    maxDiscount: 300,
    minOrder: 500,
    expiryDate: '2026-06-30',
    isExpired: false,
  },
  {
    code: 'SAVE150',
    title: '₹150 Off on ₹999+',
    description: 'Spend ₹999 or more and save a flat ₹150. Simple.',
    type: 'flat',
    value: 150,
    minOrder: 999,
    expiryDate: '2026-09-30',
    isExpired: false,
  },
  {
    code: 'FREESHIP',
    title: 'Free Delivery',
    description: 'No delivery charge on this order. On us.',
    type: 'freeship',
    value: 0,
    minOrder: 0,
    expiryDate: '2026-12-31',
    isExpired: false,
  },
  {
    code: 'OLDCODE',
    title: '5% Off (Expired)',
    description: 'This offer has ended.',
    type: 'percentage',
    value: 5,
    minOrder: 0,
    expiryDate: '2024-01-01',
    isExpired: true,
  },
]
