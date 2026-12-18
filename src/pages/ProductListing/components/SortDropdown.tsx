import { ArrowUpDown } from 'lucide-react'
import { type SortOption, SORT_LABELS } from '../hooks/useProductFilters'

interface SortDropdownProps {
  value: SortOption
  onChange: (v: SortOption) => void
}

const OPTIONS = Object.entries(SORT_LABELS) as [SortOption, string][]

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative">
      <label htmlFor="sort-select" className="sr-only">
        Sort products
      </label>
      <ArrowUpDown
        size={14}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none"
        aria-hidden="true"
      />
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="pl-8 pr-8 py-2.5 text-sm bg-white border border-[#E5E4DC] rounded-xl focus:outline-none focus:border-[#171717] text-[#171717] appearance-none cursor-pointer whitespace-nowrap"
      >
        {OPTIONS.map(([v, label]) => (
          <option key={v} value={v}>
            {label}
          </option>
        ))}
      </select>
      {/* Custom chevron */}
      <div
        className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#6B7280]"
        aria-hidden="true"
      >
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}
