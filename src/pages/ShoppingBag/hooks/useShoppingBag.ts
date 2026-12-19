import { useCallback } from 'react'
import { useStore } from '../../../store/useStore'
import { useToast } from '../../../components/Toast'
import type { ProductVariant } from '../../../types'

export function useShoppingBag() {
  const items = useStore((s) => s.items)
  const updateQuantity = useStore((s) => s.updateQuantity)
  const updateVariant = useStore((s) => s.updateVariant)
  const removeItemFromStore = useStore((s) => s.removeItem)
  const { showToast } = useToast()

  const changeQuantity = useCallback((id: string, quantity: number) => {
    const coupon = useStore.getState().activeCoupon
    updateQuantity(id, quantity)
    if (coupon && !useStore.getState().activeCoupon) {
      showToast('Coupon removed because the bag no longer meets its minimum.', 'info')
    }
  }, [updateQuantity, showToast])

  const changeVariant = useCallback((id: string, variant: ProductVariant) => {
    updateVariant(id, variant)
  }, [updateVariant])

  const removeItem = useCallback((id: string) => {
    const coupon = useStore.getState().activeCoupon
    removeItemFromStore(id)
    const invalidated = coupon && !useStore.getState().activeCoupon
    showToast(invalidated ? 'Item and ineligible coupon removed.' : 'Item removed from bag.', 'info')
  }, [removeItemFromStore, showToast])

  return {
    items,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    changeQuantity,
    changeVariant,
    removeItem,
  }
}
