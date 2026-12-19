import type { OrderItem as OrderItemData } from '../../../types'
import OrderItem from './OrderItem'

interface OrderItemsProps {
  items: OrderItemData[]
}

export default function OrderItems({ items }: OrderItemsProps) {
  const itemCount = items.reduce((count, item) => count + item.quantity, 0)

  return (
    <section
      aria-labelledby="ordered-items-heading"
      className="rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2
          id="ordered-items-heading"
          className="font-display text-xl font-bold text-[#171717]"
        >
          Items in your order
        </h2>
        <span className="text-sm text-[#6B7280]">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>
      <ul className="divide-y divide-[#E5E4DC]">
        {items.map((item) => (
          <li key={`${item.productId}-${item.variantLabel ?? 'default'}`}>
            <OrderItem item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}
