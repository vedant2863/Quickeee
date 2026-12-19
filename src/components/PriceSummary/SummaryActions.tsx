import { Link } from 'react-router-dom'
import { formatINR } from '../../utils/pricing'

interface SummaryActionsProps {
  total: number
  hasItems: boolean
  showCheckoutButton: boolean
  showPlaceOrderButton: boolean
  onPlaceOrder?: () => void
  isProcessing: boolean
  isPlaceOrderDisabled: boolean
}

export default function SummaryActions({
  total,
  hasItems,
  showCheckoutButton,
  showPlaceOrderButton,
  onPlaceOrder,
  isProcessing,
  isPlaceOrderDisabled,
}: SummaryActionsProps) {
  return (
    <>
      {showCheckoutButton && hasItems && (
        <div className="px-5 pb-5">
          <Link
            to="/checkout"
            className="block w-full rounded-xl bg-[#D9FF43] py-3.5 text-center font-display text-base font-bold text-[#171717] transition-colors hover:bg-[#c8ee32]"
          >
            Proceed to Checkout
          </Link>
        </div>
      )}
      {showPlaceOrderButton && onPlaceOrder && (
        <div className="px-5 pb-5">
          <button
            type="button"
            onClick={onPlaceOrder}
            disabled={!hasItems || isProcessing || isPlaceOrderDisabled}
            className="w-full rounded-xl bg-[#D9FF43] py-3.5 font-display text-base font-bold text-[#171717] transition-colors hover:bg-[#c8ee32] disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={`Pay ${formatINR(total)}`}
          >
            {isProcessing ? 'Processing…' : `Pay ${formatINR(total)}`}
          </button>
        </div>
      )}
    </>
  )
}
