import type { ProductVariant } from '../../../types'

interface VariantSelectorProps {
  variants: ProductVariant[]
  selected: ProductVariant | null
  onSelect: (variant: ProductVariant) => void
  showError?: boolean
}

export default function VariantSelector({
  variants,
  selected,
  onSelect,
  showError = false,
}: VariantSelectorProps) {
  if (variants.length === 0) return null

  return (
    <div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select variant">
        {variants.map((v) => (
          <button
            key={v.id}
            onClick={() => v.inStock && onSelect(v)}
            disabled={!v.inStock}
            aria-pressed={selected?.id === v.id}
            aria-label={`${v.label}${!v.inStock ? ', out of stock' : ''}`}
            className={`
              px-2.5 py-1 text-xs font-medium rounded-lg border transition-all
              ${!v.inStock
                ? 'border-[#E5E4DC] text-[#C4C4C4] line-through cursor-not-allowed bg-white'
                : selected?.id === v.id
                  ? 'border-[#171717] bg-[#171717] text-white'
                  : 'border-[#E5E4DC] text-[#171717] bg-white hover:border-[#171717]'
              }
            `}
          >
            {v.label}
          </button>
        ))}
      </div>

      {showError && (
        <p className="mt-1 text-xs text-[#FF7043]" role="alert">
          Please select a variant
        </p>
      )}
    </div>
  )
}
