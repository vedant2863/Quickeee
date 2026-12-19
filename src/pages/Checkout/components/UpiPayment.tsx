import { Smartphone } from 'lucide-react'
import type { UpiDetails } from '../../../types'
import FormField from './FormField'

interface UpiPaymentProps {
  details: UpiDetails | null
  error?: string
  onChange: (details: UpiDetails) => void
  onBlur: () => void
  disabled?: boolean
}

const APP_OPTIONS = [
  { id: 'gpay', label: 'Google Pay', demoId: 'demo@okaxis' },
  { id: 'phonepe', label: 'PhonePe', demoId: 'demo@ybl' },
  { id: 'paytm', label: 'Paytm', demoId: 'demo@paytm' },
] as const

export default function UpiPayment({
  details,
  error,
  onChange,
  onBlur,
  disabled = false,
}: UpiPaymentProps) {
  const current: UpiDetails = details ?? {
    method: 'upi',
    appOption: null,
    upiId: '',
  }

  return (
    <div className="space-y-4 rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="rounded-xl bg-[#B8A3FF]/30 p-2" aria-hidden="true">
          <Smartphone size={18} />
        </span>
        <div>
          <h3 className="font-display font-bold text-[#171717]">Pay with UPI</h3>
          <p className="mt-1 text-xs leading-5 text-[#6B7280]">
            Demo only. Use a dummy UPI ID; no payment request will be sent.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {APP_OPTIONS.map((app) => (
          <button
            key={app.id}
            type="button"
            aria-pressed={current.appOption === app.id}
            disabled={disabled}
            onClick={() =>
              onChange({
                method: 'upi',
                appOption: app.id,
                upiId: app.demoId,
              })
            }
            className={`min-h-12 rounded-xl border px-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              current.appOption === app.id
                ? 'border-[#171717] bg-[#D9FF43]/50 text-[#171717]'
                : 'border-[#E5E4DC] bg-white text-[#4B5563] hover:border-[#171717]'
            }`}
          >
            {app.label}
          </button>
        ))}
      </div>
      <FormField
        id="payment-upi-id"
        label="Demo UPI ID"
        required
        value={current.upiId}
        placeholder="demo@upi"
        autoComplete="off"
        spellCheck={false}
        hint="Choose an app above or enter a dummy ID such as demo@upi."
        error={error}
        disabled={disabled}
        onChange={(event) =>
          onChange({
            method: 'upi',
            appOption: 'manual',
            upiId: event.currentTarget.value,
          })
        }
        onBlur={onBlur}
      />
    </div>
  )
}
