import { formatOrderDateTime } from '../../../utils/order'
import SuccessAnimation from './SuccessAnimation'

interface ConfirmationHeaderProps {
  orderId: string
  createdAt: string
}

export default function ConfirmationHeader({
  orderId,
  createdAt,
}: ConfirmationHeaderProps) {
  return (
    <header className="mb-8 text-center">
      <SuccessAnimation />
      <p
        role="status"
        aria-live="polite"
        className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#6B7280]"
      >
        Order confirmed
      </p>
      <h1
        id="order-success-title"
        className="font-display text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl"
      >
        IT&apos;S YOURS!
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#6B7280] sm:text-base">
        Your mock order is confirmed. We&apos;ve saved the details below for you.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="rounded-full bg-white px-4 py-2 font-semibold text-[#171717]">
          Order {orderId}
        </span>
        <time
          className="text-[#6B7280]"
          dateTime={createdAt}
          aria-label={`Order placed ${formatOrderDateTime(createdAt)}`}
        >
          {formatOrderDateTime(createdAt)}
        </time>
      </div>
    </header>
  )
}
