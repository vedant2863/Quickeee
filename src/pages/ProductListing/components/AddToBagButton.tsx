import { ShoppingBag } from 'lucide-react'
import { motion } from 'motion/react'
import type { Product, ProductVariant } from '../../../types'
import { useStore } from '../../../store/useStore'
import { useToast } from '../../../components/Toast'

interface AddToBagButtonProps {
  product: Product
  selectedVariant: ProductVariant | null
  onVariantMissing: () => void
}

export default function AddToBagButton({
  product,
  selectedVariant,
  onVariantMissing,
}: AddToBagButtonProps) {
  const addItem = useStore((s) => s.addItem)
  const { showToast } = useToast()

  function handleClick() {
    // Guard: variant required but not selected
    if (product.variants.length > 0 && !selectedVariant) {
      onVariantMissing()
      return
    }
    addItem(product, selectedVariant)
    showToast(`${product.name} added to bag!`, 'success')
  }

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      onClick={handleClick}
      aria-label={`Add ${product.name} to bag`}
      className="w-full flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#D9FF43] text-white hover:text-[#171717] font-semibold text-sm py-2.5 rounded-xl transition-colors duration-200"
    >
      <ShoppingBag size={15} strokeWidth={2} aria-hidden="true" />
      Add to Bag
    </motion.button>
  )
}
