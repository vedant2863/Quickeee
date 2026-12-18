import { useState } from 'react'
import type { Product, ProductVariant } from '../../../types'
import ProductImage from './ProductImage'
import ProductInfo from './ProductInfo'
import VariantSelector from './VariantSelector'
import AddToBagButton from './AddToBagButton'

export default function ProductCard({ product }: { product: Product }) {
  const [variant, setVariant] = useState<ProductVariant | null>(null)
  const [missing, setMissing] = useState(false)

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      <ProductImage src={product.image} alt={product.name} badge={product.badge} category={product.category} />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <ProductInfo brand={product.brand} name={product.name} price={product.price} mrp={product.mrp} />
        <div className="flex-1">
          <VariantSelector
            variants={product.variants} selected={variant} showError={missing}
            onSelect={(value) => { setVariant(value); setMissing(false) }}
          />
        </div>
        <AddToBagButton product={product} selectedVariant={variant} onVariantMissing={() => setMissing(true)} />
      </div>
    </article>
  )
}
