import { CalendarDays, Check, Clock3, Tag } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { CouponEntry } from '../hooks/useCoupons'
import type { Coupon } from '../../../types'
import { formatINR } from '../../../utils/pricing'

interface CouponCardProps {
  entry: CouponEntry
  onApply: (code: string) => void
  onRemove: () => void
}

function discountTerms(coupon: Coupon): string {
  switch (coupon.type) {
    case 'flat':
      return `${formatINR(coupon.value)} off`
    case 'percentage':
      return coupon.maxDiscount === undefined
        ? `${coupon.value}% off`
        : `${coupon.value}% off up to ${formatINR(coupon.maxDiscount)}`
    case 'freeship':
      return 'Free delivery'
  }
}

function expiryLabel(expiryDate: string): string {
  const [year, month, day] = expiryDate.split('-').map(Number)
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

export default function CouponCard({
  entry,
  onApply,
  onRemove,
}: CouponCardProps) {
  const { coupon, eligibility, isApplied } = entry
  const reducedMotion = useReducedMotion()
  const isExpired = eligibility.reason === 'expired'
  const isUnavailable = !eligibility.eligible
  const actionDisabled = !isApplied && isUnavailable

  const reason =
    eligibility.reason === 'expired'
      ? 'This offer has expired.'
      : eligibility.reason === 'minimum'
        ? `Add ${formatINR(eligibility.shortfall)} more to unlock.`
        : null

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.24 }}
      aria-labelledby={`coupon-${coupon.code}`}
      className={`overflow-hidden rounded-2xl border bg-white ${
        isExpired
          ? 'border-[#E5E4DC] opacity-80'
          : 'border-[#E5E4DC] shadow-sm'
      }`}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-[#F8F7F0] px-2 py-1 font-mono text-xs font-bold tracking-wider text-[#171717]">
                <Tag size={12} aria-hidden="true" />
                {coupon.code}
              </span>
              {isExpired && (
                <span className="rounded-full bg-[#FEE2E2] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#991B1B]">
                  Expired
                </span>
              )}
              {isApplied && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D9FF43] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#171717]">
                  <Check size={11} aria-hidden="true" />
                  Applied
                </span>
              )}
            </div>
            <h3
              id={`coupon-${coupon.code}`}
              className="font-display text-lg font-bold leading-snug text-[#171717]"
            >
              {coupon.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">
              {coupon.description}
            </p>
          </div>
          <div className="shrink-0 rounded-xl bg-[#D9FF43]/50 px-3 py-2 text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              Deal
            </p>
            <p className="max-w-32 text-sm font-bold leading-snug text-[#171717]">
              {discountTerms(coupon)}
            </p>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-dashed border-[#E5E4DC] pt-3 text-xs">
          <div>
            <dt className="text-[#6B7280]">Minimum order</dt>
            <dd className="mt-0.5 font-semibold text-[#171717]">
              {coupon.minOrder === 0 ? 'No minimum' : formatINR(coupon.minOrder)}
            </dd>
          </div>
          <div>
            <dt className="text-[#6B7280]">Expires</dt>
            <dd className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#171717]">
              <CalendarDays size={12} aria-hidden="true" />
              {expiryLabel(coupon.expiryDate)}
            </dd>
          </div>
        </dl>

        {reason && (
          <p
            className={`mt-3 flex items-start gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
              isExpired
                ? 'bg-[#FEF2F2] text-[#991B1B]'
                : 'bg-[#F8F7F0] text-[#6B7280]'
            }`}
            role="status"
          >
            {isExpired ? (
              <Clock3 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            ) : (
              <Tag size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            )}
            {reason}
          </p>
        )}

        <div className="mt-4">
          {isApplied ? (
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove coupon ${coupon.code}`}
              className="min-h-11 w-full rounded-xl border border-[#FF7043]/40 px-4 text-sm font-semibold text-[#C2410C] transition-colors hover:bg-[#FFF7ED] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              Remove applied coupon
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onApply(coupon.code)}
              disabled={actionDisabled}
              aria-label={
                actionDisabled
                  ? `${coupon.code} unavailable: ${reason}`
                  : `Apply coupon ${coupon.code}`
              }
              className="min-h-11 w-full rounded-xl bg-[#171717] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#333333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] disabled:cursor-not-allowed disabled:bg-[#E5E4DC] disabled:text-[#6B7280]"
            >
              {isExpired ? 'Expired' : 'Apply'}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  )
}
