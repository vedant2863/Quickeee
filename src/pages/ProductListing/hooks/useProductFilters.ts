import { useMemo, useState } from 'react'
import type { Product } from '../../../types'
import { PRODUCTS } from '../../../data/products'
import { calcDiscountPct } from '../../../utils/pricing'

// ─── Types ────────────────────────────────────────────────────────────────────

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'discount-desc'

export const SORT_LABELS: Record<SortOption, string> = {
  'recommended':    'Recommended',
  'price-asc':      'Price: Low to High',
  'price-desc':     'Price: High to Low',
  'discount-desc':  'Highest Discount',
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export interface UseProductFiltersReturn {
  search: string
  setSearch: (v: string) => void
  activeCategory: string
  setActiveCategory: (v: string) => void
  sort: SortOption
  setSort: (v: SortOption) => void
  filtered: Product[]
  hasResults: boolean
}

export function useProductFilters(): UseProductFiltersReturn {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [sort, setSort] = useState<SortOption>('recommended')

  const filtered = useMemo<Product[]>(() => {
    let result = PRODUCTS

    // 1. Category filter
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory)
    }

    // 2. Search (name, case-insensitive)
    const q = search.trim().toLowerCase()
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q),
      )
    }

    // 3. Sort
    switch (sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price)
        break
      case 'discount-desc':
        result = [...result].sort((a, b) => {
          const da = calcDiscountPct(a.price, a.mrp) ?? 0
          const db = calcDiscountPct(b.price, b.mrp) ?? 0
          return db - da
        })
        break
      case 'recommended':
      default:
        // Keep original data order (editorial default)
        break
    }

    return result
  }, [search, activeCategory, sort])

  return {
    search,
    setSearch,
    activeCategory,
    setActiveCategory,
    sort,
    setSort,
    filtered,
    hasResults: filtered.length > 0,
  }
}
