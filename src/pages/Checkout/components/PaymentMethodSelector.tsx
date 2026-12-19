import { CreditCard, Smartphone } from 'lucide-react'
import type { PaymentDetails, PaymentMethodType } from '../../../types'
import { COD_MAX_AMOUNT } from '../../../utils/pricing'
import type { FieldErrors } from '../../../utils/validate'
import type { PaymentFieldName } from '../hooks/useCheckout'
import CardPayment from './CardPayment'
import CashOnDelivery from './CashOnDelivery'
import NetBankingPayment from './NetBankingPayment'
import UpiPayment from './UpiPayment'

interface PaymentMethodSelectorProps {
  method: PaymentMethodType | null
  details: PaymentDetails | null
  total: number
  errors: FieldErrors
  onMethodChange: (method: PaymentMethodType) => void
  onDetailsChange: (details: PaymentDetails) => void
  onFieldBlur: (field: PaymentFieldName) => void
  disabled?: boolean
}

const METHODS: Array<{
  value: Exclude<PaymentMethodType, 'cod'>
  label: string
  description: string
  icon: typeof Smartphone
}> = [
  { value: 'upi', label: 'UPI', description: 'Demo apps or dummy ID', icon: Smartphone },
  { value: 'card', label: 'Credit / debit card', description: 'Dummy card details only', icon: CreditCard },
  { value: 'netbanking', label: 'Net banking', description: 'Choose a bank', icon: CreditCard },
]

export default function PaymentMethodSelector({
  method,
  details,
  total,
  errors,
  onMethodChange,
  onDetailsChange,
  onFieldBlur,
  disabled = false,
}: PaymentMethodSelectorProps) {
  const codDisabled = total > COD_MAX_AMOUNT || disabled

  return (
    <section aria-labelledby="payment-method-heading" className="space-y-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6B7280]">02 · Payment</p>
        <h2 id="payment-method-heading" className="mt-1 font-display text-2xl font-bold text-[#171717]">
          Choose how to pay
        </h2>
      </div>
      <div className="rounded-2xl border border-[#E5E4DC] bg-[#171717] p-4 text-sm leading-6 text-white sm:px-5">
        <p className="font-semibold">Mock payment only</p>
        <p className="text-white/75">
          Use dummy details only. Nothing is charged or transmitted; inputs never enter a saved order.
        </p>
      </div>
      <fieldset disabled={disabled} className="space-y-3">
        <legend className="sr-only">Select a payment method</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {METHODS.map(({ value, label, description, icon: Icon }) => (
            <label
              key={value}
              className={`flex min-h-16 cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 transition-colors ${
                method === value
                  ? 'border-[#171717] bg-[#D9FF43]/30'
                  : 'border-[#E5E4DC] bg-white hover:border-[#171717]'
              }`}
            >
              <input
                type="radio"
                name="checkout-payment-method"
                value={value}
                checked={method === value}
                onChange={() => onMethodChange(value)}
                className="mt-1 size-4 accent-[#171717]"
              />
              <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-[#171717]">{label}</span>
                <span className="mt-0.5 block text-xs text-[#6B7280]">{description}</span>
              </span>
            </label>
          ))}
        </div>
        <CashOnDelivery
          selected={method === 'cod'}
          disabled={codDisabled}
          onSelect={() => onMethodChange('cod')}
        />
      </fieldset>
      {errors.method && (
        <p className="text-sm font-medium text-[#C2410C]" role="alert">{errors.method}</p>
      )}
      {method === 'upi' && (
        <UpiPayment
          details={details?.method === 'upi' ? details : null}
          error={errors.upiId}
          onChange={onDetailsChange}
          onBlur={() => onFieldBlur('upiId')}
          disabled={disabled}
        />
      )}
      {method === 'card' && (
        <CardPayment
          details={details?.method === 'card' ? details : null}
          errors={errors}
          onChange={onDetailsChange}
          onBlur={onFieldBlur}
          disabled={disabled}
        />
      )}
      {method === 'netbanking' && (
        <NetBankingPayment
          details={details?.method === 'netbanking' ? details : null}
          errors={errors}
          onChange={onDetailsChange}
          onBlur={() => onFieldBlur('bank')}
          disabled={disabled}
        />
      )}
    </section>
  )
}
