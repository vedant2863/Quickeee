import { Landmark } from 'lucide-react'
import type { NetBankingDetails } from '../../../types'
import type { FieldErrors } from '../../../utils/validate'

interface NetBankingPaymentProps {
  details: NetBankingDetails | null
  errors: FieldErrors
  onChange: (details: NetBankingDetails) => void
  onBlur: () => void
  disabled?: boolean
}

const POPULAR_BANKS = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank']
const ALL_BANKS = [
  ...POPULAR_BANKS,
  'Bank of Baroda',
  'Canara Bank',
  'IDFC FIRST Bank',
  'Indian Bank',
  'IndusInd Bank',
  'Punjab National Bank',
  'Union Bank of India',
]

export default function NetBankingPayment({
  details,
  errors,
  onChange,
  onBlur,
  disabled = false,
}: NetBankingPaymentProps) {
  const selectedBank = details?.bank ?? ''

  return (
    <div className="space-y-4 rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="rounded-xl bg-[#FF83B7]/30 p-2" aria-hidden="true">
          <Landmark size={18} />
        </span>
        <div>
          <h3 className="font-display font-bold text-[#171717]">Net banking</h3>
          <p className="mt-1 text-xs text-[#6B7280]">Mock selection only; no bank login is requested.</p>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold text-[#171717]">Popular banks</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {POPULAR_BANKS.map((bank) => (
            <button
              key={bank}
              type="button"
              aria-pressed={selectedBank === bank}
              disabled={disabled}
              onClick={() => onChange({ method: 'netbanking', bank })}
              className={`min-h-12 rounded-xl border px-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                selectedBank === bank
                  ? 'border-[#171717] bg-[#D9FF43]/50 text-[#171717]'
                  : 'border-[#E5E4DC] text-[#4B5563] hover:border-[#171717]'
              }`}
            >
              {bank}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="payment-bank" className="mb-1.5 block text-sm font-semibold text-[#171717]">
          Or choose from the full bank list
        </label>
        <select
          id="payment-bank"
          value={selectedBank}
          disabled={disabled}
          aria-invalid={Boolean(errors.bank)}
          aria-describedby={errors.bank ? 'payment-bank-error' : undefined}
          onChange={(event) => onChange({ method: 'netbanking', bank: event.currentTarget.value })}
          onBlur={onBlur}
          className="min-h-12 w-full rounded-xl border border-[#E5E4DC] bg-white px-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#F3F2EC]"
        >
          <option value="">Select a bank</option>
          {ALL_BANKS.map((bank) => (
            <option key={bank} value={bank}>{bank}</option>
          ))}
        </select>
        {errors.bank && (
          <p id="payment-bank-error" className="mt-1 text-xs font-medium text-[#C2410C]" role="alert">
            {errors.bank}
          </p>
        )}
      </div>
    </div>
  )
}
