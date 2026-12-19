import type { ReactNode } from 'react'

interface CouponListProps {
  available: ReactNode
  unavailable: ReactNode
}

export default function CouponList({
  available,
  unavailable,
}: CouponListProps) {
  return (
    <div className="mt-10 grid gap-10 xl:grid-cols-2">
      {available}
      {unavailable}
    </div>
  )
}
