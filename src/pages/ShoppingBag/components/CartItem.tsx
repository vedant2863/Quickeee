import { useState } from 'react'
import { motion } from 'motion/react'
import { Minus, Plus, Trash2, Package } from 'lucide-react'
import type { CartItem as CartItemType, ProductVariant } from '../../../types'
import { formatINR } from '../../../utils/pricing'

interface CartItemProps {
  item: CartItemType
  reducedMotion: boolean
  onQuantityChange: (id: string, quantity: number) => void
  onVariantChange: (id: string, variant: ProductVariant) => void
  onRemove: (id: string) => void
}

export default function CartItem({ item, reducedMotion, onQuantityChange, onVariantChange, onRemove }: CartItemProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const { product, selectedVariant, quantity } = item

  return (
    <motion.article
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
      transition={{ duration: reducedMotion ? 0 : 0.2 }}
      className="flex gap-3 rounded-2xl bg-white p-3 sm:gap-5 sm:p-5"
      aria-label={product.name}
    >
      <div className="flex aspect-square w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-bg sm:w-28">
        {imageFailed ? <Package size={32} aria-label="Image unavailable" /> :
          <img src={product.image} alt={product.name} onError={() => setImageFailed(true)}
            className="h-full w-full object-cover" />}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{product.brand}</p>
            <h2 className="font-display text-lg leading-snug">{product.name}</h2>
          </div>
          <button type="button" onClick={() => onRemove(item.id)}
            aria-label={`Remove ${product.name}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-bg hover:text-ink">
            <Trash2 size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="font-semibold">{formatINR(product.price)} <span className="text-xs font-normal text-muted">/ unit</span></p>
        {product.variants.length > 0 && (
          <label className="flex flex-wrap items-center gap-2 text-sm text-muted">
            Variant
            <select value={selectedVariant?.id ?? ''} aria-label={`Variant for ${product.name}`}
              onChange={(event) => {
                const variant = product.variants.find((option) => option.id === event.target.value && option.inStock)
                if (variant) onVariantChange(item.id, variant)
              }}
              className="max-w-full rounded-lg border border-border bg-white px-2 py-2 text-ink">
              {!selectedVariant && <option value="" disabled>Select variant</option>}
              {product.variants.map((variant) => (
                <option key={variant.id} value={variant.id} disabled={!variant.inStock}>
                  {variant.label}{!variant.inStock ? ' (out of stock)' : ''}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className="inline-flex items-center rounded-xl border border-border" role="group" aria-label={`Quantity for ${product.name}`}>
          <button type="button" disabled={quantity <= 1} onClick={() => onQuantityChange(item.id, quantity - 1)}
            aria-label={`Decrease quantity of ${product.name}`}
            className="flex h-11 w-11 items-center justify-center disabled:cursor-not-allowed disabled:opacity-40">
            <Minus size={16} aria-hidden="true" />
          </button>
          <span className="min-w-6 text-center font-semibold" aria-live="polite">{quantity}</span>
          <button type="button" onClick={() => onQuantityChange(item.id, quantity + 1)}
            aria-label={`Increase quantity of ${product.name}`}
            className="flex h-11 w-11 items-center justify-center">
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
