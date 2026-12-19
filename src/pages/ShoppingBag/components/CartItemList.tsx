import { AnimatePresence, useReducedMotion } from 'motion/react'
import type { CartItem as CartItemType, ProductVariant } from '../../../types'
import CartItem from './CartItem'

interface CartItemListProps {
  items: CartItemType[]
  onQuantityChange: (id: string, quantity: number) => void
  onVariantChange: (id: string, variant: ProductVariant) => void
  onRemove: (id: string) => void
}

export default function CartItemList({ items, onQuantityChange, onVariantChange, onRemove }: CartItemListProps) {
  const reducedMotion = useReducedMotion()
  return (
    <section aria-label="Items in your bag" className="space-y-3">
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <CartItem key={item.id} item={item} reducedMotion={Boolean(reducedMotion)}
            onQuantityChange={onQuantityChange} onVariantChange={onVariantChange} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </section>
  )
}
