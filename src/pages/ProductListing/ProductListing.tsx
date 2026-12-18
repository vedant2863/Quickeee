import { useEffect, useState } from 'react'
import { PRODUCTS } from '../../data/products'
import HeroSection from './components/HeroSection'
import CategoryFilter from './components/CategoryFilter'
import ProductToolbar from './components/ProductToolbar'
import ProductGrid from './components/ProductGrid'
import { useProductFilters } from './hooks/useProductFilters'

export default function ProductListing() {
  const filters = useProductFilters()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timer)
  }, [])

  function resetFilters() {
    filters.setSearch('')
    filters.setActiveCategory('All')
    filters.setSort('recommended')
  }

  return (
    <div className="bg-bg text-ink">
      <HeroSection />
      <section aria-label="Product collection" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6 space-y-4">
          <ProductToolbar
            search={filters.search} onSearchChange={filters.setSearch}
            sort={filters.sort} onSortChange={filters.setSort}
            resultCount={filters.filtered.length} totalCount={PRODUCTS.length}
          />
          <CategoryFilter active={filters.activeCategory} onChange={filters.setActiveCategory} />
        </div>
        <ProductGrid products={filters.filtered} loading={loading} onReset={resetFilters} />
      </section>
    </div>
  )
}
