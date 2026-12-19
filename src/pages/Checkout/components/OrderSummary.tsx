import PriceSummary from '../../../components/PriceSummary/PriceSummary'

interface OrderSummaryProps {
  canPlaceOrder: boolean
  isSubmitting: boolean
  onPlaceOrder: () => void
}

export default function OrderSummary({
  canPlaceOrder,
  isSubmitting,
  onPlaceOrder,
}: OrderSummaryProps) {
  return (
    <aside
      aria-label="Checkout order summary"
      className="sticky top-20 z-20 max-h-[calc(100dvh-6rem)] overflow-y-auto lg:top-24"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-[#171717]">Your order</h2>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#6B7280]">
          Mock checkout
        </span>
      </div>
      <PriceSummary
        showPlaceOrderButton
        onPlaceOrder={onPlaceOrder}
        isProcessing={isSubmitting}
        isPlaceOrderDisabled={!canPlaceOrder}
      />
    </aside>
  )
}
