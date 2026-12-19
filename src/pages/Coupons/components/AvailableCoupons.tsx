import { Sparkles } from 'lucide-react'
import type { CouponEntry } from '../hooks/useCoupons'
import CouponCard from './CouponCard'

interface AvailableCouponsProps {
  items: CouponEntry[]
  onApply: (code: string) => void
  onRemove: () => void
}

export default function AvailableCoupons({
  items,
  onApply,
  onRemove,
}: AvailableCouponsProps) {
  return (
    <section aria-labelledby="available-coupons-title">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">
            <Sparkles size={13} aria-hidden="true" />
            Ready for your bag
          </p>
          <h2
            id="available-coupons-title"
            className="font-display text-2xl font-bold text-[#171717]"
          >
            Available
          </h2>
        </div>
        <span className="rounded-full bg-[#D9FF43] px-3 py-1 text-xs font-bold text-[#171717]">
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
          No offers match your bag just yet.
        </p>
      )}
    </section>
  )
}
