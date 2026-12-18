import { formatINR, calcDiscountPct } from '../../../utils/pricing'

interface ProductInfoProps {
  brand: string
  name: string
  price: number
  mrp: number
}

export default function ProductInfo({ brand, name, price, mrp }: ProductInfoProps) {
  const discountPct = calcDiscountPct(price, mrp)

  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wide">{brand}</p>
      <h3 className="font-display font-semibold text-[#171717] text-sm leading-snug line-clamp-2">
        {name}
      </h3>

      <div className="flex items-baseline gap-2 flex-wrap pt-0.5">
        <span className="font-display font-bold text-base text-[#171717]">
          {formatINR(price)}
        </span>
        {mrp > price && (
          <>
            <span className="text-xs text-[#6B7280] line-through">{formatINR(mrp)}</span>
            {discountPct !== null && (
              <span className="text-xs font-bold text-green-600">
                {discountPct}% off
              </span>
            )}
          </>
        )}
      </div>
    </div>
  )
}
