import { ChevronRight, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Coupon } from '../../types'

interface CouponRowProps {
  coupon: Coupon | null
  onRemove: () => void
}

export default function CouponRow({ coupon, onRemove }: CouponRowProps) {
  return (
    <div className="border-t border-[#E5E4DC] px-5 pb-4 pt-4">
      {coupon ? (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#D9FF43] bg-[#D9FF43]/20 px-3 py-2">
          <div className="flex items-center gap-2">
            <Tag size={15} className="shrink-0 text-[#171717]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#171717]">{coupon.code}</span>
            <span className="text-xs text-[#6B7280]">applied</span>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="text-xs font-semibold text-[#FF7043] hover:underline"
            aria-label={`Remove coupon ${coupon.code}`}
          >
            Remove
          </button>
        </div>
      ) : (
        <Link
          to="/coupons"
          className="group flex w-full items-center justify-between text-sm font-medium text-[#171717] hover:text-[#171717]"
        >
          <span className="flex items-center gap-2">
            <Tag size={15} className="text-[#6B7280]" aria-hidden="true" />
            View available coupons
          </span>
          <ChevronRight
            size={15}
            className="text-[#6B7280] transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  )
}
