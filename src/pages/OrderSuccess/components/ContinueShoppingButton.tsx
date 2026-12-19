import { ArrowRight } from 'lucide-react'

interface ContinueShoppingButtonProps {
  onContinue: () => void
}

export default function ContinueShoppingButton({
  onContinue,
}: ContinueShoppingButtonProps) {
  return (
    <button
      type="button"
      onClick={onContinue}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D9FF43] px-6 font-display font-bold text-[#171717] transition-colors hover:bg-[#c8ee32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
    >
      Continue Shopping
      <ArrowRight size={18} aria-hidden="true" />
    </button>
  )
}
