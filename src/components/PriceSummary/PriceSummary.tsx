import { useStore } from '../../store/useStore'
import { calcPriceSummary } from '../../utils/pricing'
import CouponRow from './CouponRow'
import PriceBreakdown from './PriceBreakdown'
import SummaryActions from './SummaryActions'

interface PriceSummaryProps {
  showCouponRow?: boolean
  showCheckoutButton?: boolean
  showPlaceOrderButton?: boolean
  onPlaceOrder?: () => void
  isProcessing?: boolean
  isPlaceOrderDisabled?: boolean
}

export default function PriceSummary({
  showCouponRow = false,
  showCheckoutButton = false,
  showPlaceOrderButton = false,
  onPlaceOrder,
  isProcessing = false,
  isPlaceOrderDisabled = false,
}: PriceSummaryProps) {
  const items = useStore((state) => state.items)
  const activeCoupon = useStore((state) => state.activeCoupon)
  const removeCoupon = useStore((state) => state.removeCoupon)
  const summary = calcPriceSummary(items, activeCoupon)
  const hasItems = items.length > 0
  const itemCount = items.reduce((count, item) => count + item.quantity, 0)

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E4DC] bg-white">
      <PriceBreakdown
        itemCount={itemCount}
        hasItems={hasItems}
        couponCode={activeCoupon?.code}
        freeDeliveryCouponCode={
          activeCoupon?.type === 'freeship' ? activeCoupon.code : undefined
        }
        {...summary}
      />
      {showCouponRow && (
        <CouponRow coupon={activeCoupon} onRemove={removeCoupon} />
      )}
      <SummaryActions
        total={summary.total}
        hasItems={hasItems}
        showCheckoutButton={showCheckoutButton}
        showPlaceOrderButton={showPlaceOrderButton}
        onPlaceOrder={onPlaceOrder}
        isProcessing={isProcessing}
        isPlaceOrderDisabled={isPlaceOrderDisabled}
      />
    </div>
  )
}
