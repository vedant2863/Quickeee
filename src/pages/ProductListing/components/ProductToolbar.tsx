import type { SortOption } from '../hooks/useProductFilters'
import SearchBar from './SearchBar'
import SortDropdown from './SortDropdown'

interface ProductToolbarProps {
  search: string
  onSearchChange: (v: string) => void
  sort: SortOption
  onSortChange: (v: SortOption) => void
  resultCount: number
  totalCount: number
}

export default function ProductToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  resultCount,
  totalCount,
}: ProductToolbarProps) {
  const isFiltered = resultCount < totalCount

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Search + Sort row */}
      <div className="flex gap-2 items-center flex-1 min-w-0">
        <SearchBar value={search} onChange={onSearchChange} />
        <SortDropdown value={sort} onChange={onSortChange} />
      </div>

      {/* Result count */}
      <p className="text-sm text-[#6B7280] shrink-0" aria-live="polite" aria-atomic="true">
        {isFiltered ? (
          <>
            <span className="font-semibold text-[#171717]">{resultCount}</span> of {totalCount} products
          </>
        ) : (
          <>{totalCount} products</>
        )}
      </p>
    </div>
  )
}
