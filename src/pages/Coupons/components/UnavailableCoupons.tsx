import { CircleHelp } from 'lucide-react'
import type { CouponEntry } from '../hooks/useCoupons'
import CouponCard from './CouponCard'

interface UnavailableCouponsProps {
  items: CouponEntry[]
  onApply: (code: string) => void
  onRemove: () => void
}

export default function UnavailableCoupons({
  items,
  onApply,
  onRemove,
}: UnavailableCouponsProps) {
  return (
    <section aria-labelledby="unavailable-coupons-title">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">
            <CircleHelp size={13} aria-hidden="true" />
            A little more to unlock
          </p>
          <h2
            id="unavailable-coupons-title"
            className="font-display text-2xl font-bold text-[#171717]"
          >
            Unavailable
          </h2>
        </div>
        <span className="rounded-full bg-[#E5E4DC] px-3 py-1 text-xs font-bold text-[#171717]">
          {items.length} {items.length === 1 ? 'deal' : 'deals'}
        </span>
      </div>

      {items.length > 0 ? (
        <div className="space-y-3">
          {items.map((entry) => (
            <CouponCard
              key={entry.coupon.code}
              entry={entry}
              onApply={onApply}
              onRemove={onRemove}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#D1D5DB] bg-white px-4 py-8 text-center text-sm text-[#6B7280]">
          You’re all set — every offer is ready to use.
        </p>
      )}
    </section>
  )
}
