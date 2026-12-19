import type { OrderItem as OrderItemData } from '../../../types'
import { formatINR } from '../../../utils/pricing'

interface OrderItemProps {
  item: OrderItemData
}

export default function OrderItem({ item }: OrderItemProps) {
  return (
    <article className="flex gap-4 py-4 first:pt-0 last:pb-0">
      <img
        src={item.image}
        alt={item.name}
        className="size-20 shrink-0 rounded-xl bg-[#F8F7F0] object-cover sm:size-24"
      />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
          {item.brand}
        </p>
        <h3 className="mt-1 break-words font-display font-bold text-[#171717]">
          {item.name}
        </h3>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-[#4B5563]">
          {item.variantLabel && <span>Variant: {item.variantLabel}</span>}
          <span>Qty: {item.quantity}</span>
        </div>
        <p className="mt-2 text-sm font-semibold text-[#171717]">
          {formatINR(item.price)} <span className="font-normal text-[#6B7280]">each</span>
        </p>
      </div>
    </article>
  )
}
