import { useState } from 'react'
import type { ProductBadge } from '../../../types'

// Fallback color blocks keyed by category — used when image fails to load
const FALLBACK_BG: Record<string, string> = {
  Footwear:  '#8EDFFF',
  Apparel:   '#FF83B7',
  Tech:      '#B8A3FF',
  Lifestyle: '#D9FF43',
}

const BADGE_STYLES: Record<ProductBadge, string> = {
  BESTSELLER: 'bg-[#FF7043] text-white',
  NEW:        'bg-[#D9FF43] text-[#171717]',
  TRENDING:   'bg-[#B8A3FF] text-[#171717]',
}

interface ProductImageProps {
  src: string
  alt: string
  badge?: ProductBadge
  category: string
}

export default function ProductImage({ src, alt, badge, category }: ProductImageProps) {
  const [errored, setErrored] = useState(false)
  const fallbackBg = FALLBACK_BG[category] ?? '#E5E4DC'

  return (
    <div className="relative aspect-square w-full overflow-hidden bg-[#F8F7F0] group">
      {errored ? (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ backgroundColor: fallbackBg }}
          aria-label={`${alt} image unavailable`}
        >
          <span className="text-4xl" aria-hidden="true">📦</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setErrored(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {badge && (
        <span
          className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${BADGE_STYLES[badge]}`}
          aria-label={`${badge} badge`}
        >
          {badge}
        </span>
      )}
    </div>
  )
}
