import { TicketPercent } from 'lucide-react'

export default function CouponHeader() {
  return (
    <header className="space-y-3">
      <p className="inline-flex items-center gap-2 rounded-full bg-[#D9FF43] px-3 py-1 text-xs font-bold uppercase tracking-widest">
        <TicketPercent size={14} aria-hidden="true" />
        Better checkout energy
      </p>
      <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        A LITTLE EXTRA
        <br />
        OFF.
      </h1>
      <p className="max-w-xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
        Pick a deal that fits your bag. One code at a time, always shown in your
        final total.
      </p>
    </header>
  )
}
