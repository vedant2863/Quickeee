import type { Address } from '../../../types'
import { formatDeliveryDate } from '../../../utils/order'

interface DeliveryDetailsProps {
  address: Address
  estimatedDelivery: string
}

export default function DeliveryDetails({
  address,
  estimatedDelivery,
}: DeliveryDetailsProps) {
  return (
    <section
      aria-labelledby="delivery-details-heading"
      className="rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6"
    >
      <h2
        id="delivery-details-heading"
        className="font-display text-lg font-bold text-[#171717]"
      >
        Delivery details
      </h2>
      <address className="mt-3 not-italic text-sm leading-6 text-[#4B5563]">
        <span className="block font-semibold text-[#171717]">{address.fullName}</span>
        <span className="block">{address.street}</span>
        <span className="block">
          {address.city}, {address.state} {address.pin}
        </span>
        <span className="mt-2 block">{address.phone}</span>
        <span className="block break-all">{address.email}</span>
      </address>
      <p className="mt-4 rounded-xl bg-[#F8F7F0] px-4 py-3 text-sm text-[#4B5563]">
        Estimated delivery:{' '}
        <strong className="text-[#171717]">
          {formatDeliveryDate(estimatedDelivery)}
        </strong>
      </p>
    </section>
  )
}
