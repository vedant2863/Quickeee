import { Search, X } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative flex-1 min-w-0">
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none"
        aria-hidden="true"
      />
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products…"
        autoComplete="off"
        className="w-full pl-9 pr-8 py-2.5 text-sm bg-white border border-[#E5E4DC] rounded-xl focus:outline-none focus:border-[#171717] placeholder:text-[#6B7280] text-[#171717]"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#171717] transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
