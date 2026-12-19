import { ArrowRight, Tag } from 'lucide-react'
import type { FormEvent } from 'react'

interface CouponInputProps {
  value: string
  error: string | null
  onChange: (value: string) => void
  onSubmit: () => void
}

export default function CouponInput({
  value,
  error,
  onChange,
  onSubmit,
}: CouponInputProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E5E4DC] bg-white p-4 shadow-sm sm:p-5"
      noValidate
    >
      <label
        htmlFor="coupon-code"
        className="mb-2 block text-sm font-semibold text-[#171717]"
      >
        Have a code?
      </label>
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Tag
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
          <input
            id="coupon-code"
            name="couponCode"
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="ENTER CODE"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'coupon-code-error' : undefined}
            className="h-12 w-full rounded-xl border border-[#E5E4DC] bg-[#F8F7F0] pl-10 pr-3 text-sm font-semibold uppercase tracking-wide text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#171717] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-[#171717] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#333333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          Apply
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
      {error && (
        <p
          id="coupon-code-error"
          role="alert"
          aria-live="polite"
          className="mt-2 text-sm font-medium text-[#C2410C]"
        >
          {error}
        </p>
      )}
      {!error && (
        <p className="mt-2 text-xs text-[#6B7280]">
          We’ll check the code against your current bag.
        </p>
      )}
    </form>
  )
}
