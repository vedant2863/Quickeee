import { CATEGORIES } from '../../../data/products'

interface CategoryFilterProps {
  active: string
  onChange: (category: string) => void
}

// Badge accent colours per category — purely decorative
const CATEGORY_COLORS: Record<string, string> = {
  All:        'bg-[#171717] text-white',
  Footwear:   'bg-[#FF83B7] text-[#171717]',
  Apparel:    'bg-[#B8A3FF] text-[#171717]',
  Tech:       'bg-[#8EDFFF] text-[#171717]',
  Lifestyle:  'bg-[#FF7043] text-white',
}

const INACTIVE = 'bg-white text-[#171717] border border-[#E5E4DC] hover:border-[#171717]'

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1"
    >
      {CATEGORIES.map((cat) => {
        const isActive = cat === active
        const activeStyle = CATEGORY_COLORS[cat] ?? 'bg-[#D9FF43] text-[#171717]'
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            aria-pressed={isActive}
            className={`
              shrink-0 px-4 py-2 text-sm font-semibold rounded-full transition-all
              ${isActive ? activeStyle : INACTIVE}
            `}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}
