import { motion, useReducedMotion } from 'motion/react'
import AvailableCoupons from './components/AvailableCoupons'
import CouponHeader from './components/CouponHeader'
import CouponInput from './components/CouponInput'
import CouponList from './components/CouponList'
import UnavailableCoupons from './components/UnavailableCoupons'
import { useCoupons } from './hooks/useCoupons'

export default function Coupons() {
  const coupons = useCoupons()
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.3 }}
      className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-end">
        <CouponHeader />
        <CouponInput
          value={coupons.code}
          error={coupons.error}
          onChange={coupons.updateCode}
          onSubmit={coupons.applyManualCode}
        />
      </div>

      <CouponList
        available={
          <AvailableCoupons
            items={coupons.availableCoupons}
            onApply={coupons.applyCode}
            onRemove={coupons.removeCoupon}
          />
        }
        unavailable={
          <UnavailableCoupons
            items={coupons.unavailableCoupons}
            onApply={coupons.applyCode}
            onRemove={coupons.removeCoupon}
          />
        }
      />
    </motion.div>
  )
}
