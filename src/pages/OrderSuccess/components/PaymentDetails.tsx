import type { OrderStatus, PaymentMethodType } from '../../../types'
import { formatINR } from '../../../utils/pricing'
import { paymentMethodLabel } from '../../../utils/order'

interface PaymentDetailsProps {
  paymentMethod: PaymentMethodType
  status: OrderStatus
  total: number
}

export default function PaymentDetails({
  paymentMethod,
  status,
  total,
}: PaymentDetailsProps) {
  const isCod = paymentMethod === 'cod'
  const paymentStatus = isCod
    ? 'Payment due on delivery'
    : status === 'paid'
      ? 'Paid · mock payment'
      : 'Payment pending'

  return (
    <section
      aria-labelledby="payment-details-heading"
      className="rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6"
    >
      <h2
        id="payment-details-heading"
        className="font-display text-lg font-bold text-[#171717]"
      >
        Payment summary
      </h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex flex-wrap justify-between gap-2">
          <dt className="text-[#6B7280]">Payment method</dt>
          <dd className="font-semibold text-[#171717]">
            {paymentMethodLabel(paymentMethod)}
          </dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2">
          <dt className="text-[#6B7280]">Status</dt>
          <dd className="font-semibold text-[#171717]">{paymentStatus}</dd>
        </div>
        <div className="flex items-end justify-between gap-3 border-t border-[#E5E4DC] pt-3">
          <dt className="font-semibold text-[#171717]">
            {isCod ? 'Amount payable' : 'Amount paid'}
          </dt>
          <dd className="font-display text-xl font-bold text-[#171717]">
            {formatINR(total)}
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-xs leading-5 text-[#6B7280]">
        This order uses a mock payment. No real payment was processed.
      </p>
    </section>
  )
}
