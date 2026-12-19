import { Truck } from 'lucide-react'
import { formatINR, COD_MAX_AMOUNT } from '../../../utils/pricing'

interface CashOnDeliveryProps {
  selected: boolean
  disabled: boolean
  onSelect: () => void
}

export default function CashOnDelivery({
  selected,
  disabled,
  onSelect,
}: CashOnDeliveryProps) {
  return (
    <label
      className={`flex min-h-16 cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 transition-colors ${
        disabled
          ? 'cursor-not-allowed border-[#E5E4DC] bg-[#F8F7F0] opacity-70'
          : selected
            ? 'border-[#171717] bg-[#D9FF43]/30'
            : 'border-[#E5E4DC] bg-white hover:border-[#171717]'
      }`}
    >
      <input
        type="radio"
        name="checkout-payment-method"
        value="cod"
        checked={selected}
        disabled={disabled}
        onChange={onSelect}
        className="mt-1 size-4 accent-[#171717]"
      />
      <span className="mt-0.5" aria-hidden="true"><Truck size={18} /></span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-[#171717]">Cash on Delivery</span>
        <span className="mt-0.5 block text-xs text-[#6B7280]">
          {disabled
            ? `Available only when payable amount is ${formatINR(COD_MAX_AMOUNT)} or less.`
            : 'Pay at your door. No extra payment details needed.'}
        </span>
      </span>
    </label>
  )
}
