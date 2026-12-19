import { Truck } from 'lucide-react'
import {
  formatINR,
  FREE_DELIVERY_THRESHOLD,
} from '../../utils/pricing'

interface PriceBreakdownProps {
  itemCount: number
  hasItems: boolean
  couponCode?: string
  mrpTotal: number
  productDiscount: number
  couponDiscount: number
  delivery: number
  total: number
  freeDeliveryShortfall: number
  freeDeliveryCouponCode?: string
}

interface PriceLineProps {
  label: string
  value: string
  muted?: boolean
  highlight?: boolean
}

function PriceLine({ label, value, muted = false, highlight = false }: PriceLineProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className={`text-sm ${muted ? 'text-[#6B7280]' : 'text-[#171717]'}`}>
        {label}
      </span>
      <span
        className={`text-sm font-medium ${
          highlight
            ? 'text-green-600'
            : muted
              ? 'text-[#6B7280]'
              : 'text-[#171717]'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

export default function PriceBreakdown({
  itemCount,
  hasItems,
  couponCode,
  mrpTotal,
  productDiscount,
  couponDiscount,
  delivery,
  total,
  freeDeliveryShortfall,
  freeDeliveryCouponCode,
}: PriceBreakdownProps) {
  return (
    <>
      <div className="border-b border-[#E5E4DC] px-5 pb-3 pt-5">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          Price Details
        </h2>
      </div>

      <div className="space-y-3 px-5 py-4">
        <PriceLine label={`MRP Total (${itemCount} items)`} value={formatINR(mrpTotal)} muted />
        <PriceLine label="Product Discount" value={`−${formatINR(productDiscount)}`} highlight />
        <PriceLine
          label={couponCode ? `Coupon Discount (${couponCode})` : 'Coupon Discount'}
          value={`−${formatINR(couponDiscount)}`}
          highlight
        />
        <PriceLine
          label="Delivery"
          value={delivery === 0 ? 'FREE' : formatINR(delivery)}
          highlight={delivery === 0}
        />

        {freeDeliveryShortfall > 0 && delivery > 0 && hasItems && (
          <p className="rounded-lg bg-[#F8F7F0] px-3 py-2 text-xs text-[#6B7280]">
            Add{' '}
            <span className="font-semibold text-[#171717]">
              {formatINR(freeDeliveryShortfall)}
            </span>{' '}
            more for free delivery
          </p>
        )}

        <div className="border-t border-dashed border-[#E5E4DC] pt-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-base font-bold text-[#171717]">
              Total Payable
            </span>
            <span className="font-display text-xl font-bold text-[#171717]">
              {formatINR(total)}
            </span>
          </div>
          {productDiscount + couponDiscount > 0 && (
            <p className="mt-1 inline-block rounded-md bg-[#D9FF43] px-2 py-1 text-xs font-semibold text-[#171717]">
              You're saving {formatINR(productDiscount + couponDiscount)}!
            </p>
          )}
        </div>
      </div>

      {delivery === 0 && hasItems && (
        <div className="px-5 pb-4">
          <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <Truck size={13} aria-hidden="true" />
            <span>
              {freeDeliveryCouponCode
                ? `Free delivery applied with ${freeDeliveryCouponCode}`
                : `Free delivery on orders of ${formatINR(FREE_DELIVERY_THRESHOLD)}`}
            </span>
          </div>
        </div>
      )}
    </>
  )
}
