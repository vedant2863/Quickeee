import { motion, stagger, useReducedMotion } from 'motion/react'
import { SearchX } from 'lucide-react'
import type { Product } from '../../../types'
import EmptyState from '../../../components/EmptyState'
import ProductCard from './ProductCard'
import ProductSkeleton from './ProductSkeleton'

interface ProductGridProps {
  products: Product[]
  loading: boolean
  onReset: () => void
}

export default function ProductGrid({ products, loading, onReset }: ProductGridProps) {
  const reducedMotion = useReducedMotion()
  const grid = 'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  if (loading) return (
    <div className={grid} role="status" aria-label="Loading products">
      {Array.from({ length: 8 }, (_, i) => <ProductSkeleton key={i} />)}
    </div>
  )
  if (!products.length) return (
    <EmptyState icon={<SearchX size={48} />} title="No finds yet"
      description="Try another search or category."
      action={<button className="rounded-xl bg-primary px-5 py-3 font-semibold" onClick={onReset}>Clear filters</button>} />
  )
  return (
    <motion.div key={products.map((p) => p.id).join(',')} className={grid}
      initial="hidden" animate="visible"
      variants={{ hidden: {}, visible: { transition: { delayChildren: reducedMotion ? 0 : stagger(0.035) } } }}>
      {products.map((product) => (
        <motion.div key={product.id} variants={{
          hidden: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 },
          visible: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.25 } },
        }}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  )
}
