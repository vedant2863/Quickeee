import { Link } from 'react-router-dom'
import { ShoppingBag as BagIcon } from 'lucide-react'
import EmptyState from '../../components/EmptyState'
import PriceSummary from '../../components/PriceSummary/PriceSummary'
import BagHeader from './components/BagHeader'
import CartItemList from './components/CartItemList'
import { useShoppingBag } from './hooks/useShoppingBag'

export default function ShoppingBag() {
  const bag = useShoppingBag()
  const hasItems = bag.items.length > 0

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <BagHeader itemCount={bag.itemCount} />
      <div className={hasItems ? 'grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]' : ''}>
        <CartItemList items={bag.items} onQuantityChange={bag.changeQuantity}
          onVariantChange={bag.changeVariant} onRemove={bag.removeItem} />
        {hasItems ? (
          <aside aria-label="Bag price summary">
            <PriceSummary showCouponRow showCheckoutButton />
          </aside>
        ) : (
          <EmptyState icon={<BagIcon size={64} />} title="Your bag is empty"
            description="Your next good find is waiting."
            action={<Link to="/" className="inline-flex rounded-xl bg-primary px-5 py-3 font-semibold text-ink">Continue Shopping</Link>} />
        )}
      </div>
    </div>
  )
}
