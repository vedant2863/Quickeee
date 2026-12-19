import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function BagHeader({ itemCount }: { itemCount: number }) {
  return (
    <header className="mb-8 space-y-3">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Continue Shopping
      </Link>
      <h1 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-tight tracking-tight">
        YOUR BAG IS LOOKING GOOD.
      </h1>
      <p className="text-sm text-muted">{itemCount} {itemCount === 1 ? 'item' : 'items'} in your bag</p>
    </header>
  )
}
