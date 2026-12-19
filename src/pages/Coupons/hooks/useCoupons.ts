import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COUPONS } from '../../../data/coupons'
import { useStore } from '../../../store/useStore'
import type { Coupon } from '../../../types'
import { getCouponEligibility, type CouponEligibility } from '../../../utils/coupons'
import { calcSubtotal } from '../../../utils/pricing'
import { validateCouponInput } from '../../../utils/validate'

export interface CouponEntry {
  coupon: Coupon
  eligibility: CouponEligibility
  isApplied: boolean
}

export function useCoupons() {
  const navigate = useNavigate()
  const items = useStore((state) => state.items)
  const activeCoupon = useStore((state) => state.activeCoupon)
  const applyCouponToStore = useStore((state) => state.applyCoupon)
  const removeCouponFromStore = useStore((state) => state.removeCoupon)
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  const subtotal = calcSubtotal(items)
  const entries: CouponEntry[] = COUPONS.map((coupon) => ({
    coupon,
    eligibility: getCouponEligibility(coupon, subtotal),
    isApplied: activeCoupon?.code === coupon.code,
  }))

  const applyCode = (submittedCode: string) => {
    const formatError = validateCouponInput(submittedCode)
    if (formatError) {
      setError(formatError)
      return
    }

    const result = applyCouponToStore(submittedCode, subtotal)
    if (!result.ok) {
      setError(result.error)
      return
    }

    setError(null)
    setCode('')
    navigate('/bag')
  }

  const updateCode = (value: string) => {
    setCode(value)
    if (error) setError(null)
  }

  const applyManualCode = () => applyCode(code)

  const removeCoupon = () => {
    removeCouponFromStore()
    setError(null)
  }

  return {
    code,
    error,
    availableCoupons: entries.filter((entry) => entry.eligibility.eligible),
    unavailableCoupons: entries.filter((entry) => !entry.eligibility.eligible),
    updateCode,
    applyManualCode,
    applyCode,
    removeCoupon,
  }
}
