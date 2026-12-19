import { CreditCard } from 'lucide-react'
import type { CardDetails } from '../../../types'
import { detectCardNetwork, formatCardExpiry, formatCardNumber } from '../../../utils/payment'
import type { FieldErrors } from '../../../utils/validate'
import FormField from './FormField'

interface CardPaymentProps {
  details: CardDetails | null
  errors: FieldErrors
  onChange: (details: CardDetails) => void
  onBlur: (field: 'number' | 'expiry' | 'cvv' | 'nameOnCard') => void
  disabled?: boolean
}

const EMPTY_CARD: CardDetails = {
  method: 'card',
  number: '',
  expiry: '',
  cvv: '',
  nameOnCard: '',
  network: 'unknown',
}

const NETWORK_LABELS: Record<CardDetails['network'], string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  rupay: 'RuPay',
  unknown: 'Card network',
}

export default function CardPayment({
  details,
  errors,
  onChange,
  onBlur,
  disabled = false,
}: CardPaymentProps) {
  const current = details ?? EMPTY_CARD
  const network = detectCardNetwork(current.number)

  return (
    <div className="space-y-4 rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="rounded-xl bg-[#8EDFFF]/40 p-2" aria-hidden="true">
          <CreditCard size={18} />
        </span>
        <div>
          <h3 className="font-display font-bold text-[#171717]">Demo card</h3>
          <p className="mt-1 text-xs leading-5 text-[#6B7280]">
            Use dummy values only. Never enter real card details; nothing is charged or persisted.
          </p>
        </div>
      </div>
      <FormField
        id="payment-card-number"
        label="Demo card number"
        required
        value={formatCardNumber(current.number)}
        placeholder="4242 4242 4242 4242"
        inputMode="numeric"
        autoComplete="off"
        maxLength={19}
        hint="Supported demo networks: Visa, Mastercard, RuPay."
        error={errors.number}
        disabled={disabled}
        onChange={(event) => {
          const number = event.currentTarget.value.replace(/\D/g, '').slice(0, 16)
          onChange({
            ...current,
            number,
            network: detectCardNetwork(number),
          })
        }}
        onBlur={() => onBlur('number')}
      />
      <p className="text-xs font-semibold text-[#6B7280]" aria-live="polite">
        Detected network: <span className="text-[#171717]">{NETWORK_LABELS[network]}</span>
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <FormField
            id="payment-card-expiry"
            label="Expiry (MM/YY)"
            required
            value={current.expiry}
            placeholder="MM/YY"
            inputMode="numeric"
            autoComplete="off"
            maxLength={5}
            error={errors.expiry}
            disabled={disabled}
            onChange={(event) =>
              onChange({ ...current, expiry: formatCardExpiry(event.currentTarget.value) })
            }
            onBlur={() => onBlur('expiry')}
          />
        </div>
        <div>
          <FormField
            id="payment-card-cvv"
            label="CVV (dummy)"
            required
            type="password"
            value={current.cvv}
            placeholder="•••"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            error={errors.cvv}
            disabled={disabled}
            onChange={(event) =>
              onChange({
                ...current,
                cvv: event.currentTarget.value.replace(/\D/g, '').slice(0, 4),
              })
            }
            onBlur={() => onBlur('cvv')}
          />
        </div>
        <div className="sm:col-span-3">
          <FormField
            id="payment-card-name"
            label="Name on demo card"
            required
            value={current.nameOnCard}
            placeholder="Demo Shopper"
            autoComplete="off"
            error={errors.nameOnCard}
            disabled={disabled}
            onChange={(event) => onChange({ ...current, nameOnCard: event.currentTarget.value })}
            onBlur={() => onBlur('nameOnCard')}
          />
        </div>
      </div>
    </div>
  )
}
