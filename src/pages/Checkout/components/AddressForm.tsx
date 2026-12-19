import type { Address } from '../../../types'
import type { FieldErrors } from '../../../utils/validate'
import FormField from './FormField'

interface AddressFormProps {
  address: Address
  errors: FieldErrors
  mode: 'edit' | 'new'
  onChange: (field: keyof Address, value: string) => void
  onBlur: (field: keyof Address) => void
  onSubmit: () => void
  onCancel: () => void
  disabled?: boolean
}

export default function AddressForm({
  address,
  errors,
  mode,
  onChange,
  onBlur,
  onSubmit,
  onCancel,
  disabled = false,
}: AddressFormProps) {
  const fields: Array<{
    name: keyof Address
    label: string
    type?: string
    inputMode?: 'text' | 'email' | 'tel' | 'numeric'
    autoComplete?: string
    maxLength?: number
  }> = [
    { name: 'fullName', label: 'Full name', autoComplete: 'name' },
    { name: 'phone', label: 'Mobile number', type: 'tel', inputMode: 'tel', autoComplete: 'tel', maxLength: 10 },
    { name: 'email', label: 'Email address', type: 'email', inputMode: 'email', autoComplete: 'email' },
    { name: 'street', label: 'Street address', autoComplete: 'street-address' },
    { name: 'city', label: 'City', autoComplete: 'address-level2' },
    { name: 'state', label: 'State', autoComplete: 'address-level1' },
    { name: 'pin', label: 'PIN code', inputMode: 'numeric', autoComplete: 'postal-code', maxLength: 6 },
  ]

  return (
    <form
      className="rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
      noValidate
    >
      <div className="mb-5">
        <h3 className="font-display text-lg font-bold text-[#171717]">
          {mode === 'new' ? 'Add a new address' : 'Edit delivery address'}
        </h3>
        <p className="mt-1 text-sm text-[#6B7280]">All fields are required for delivery.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.name === 'street' ? 'sm:col-span-2' : undefined}>
            <FormField
              id={`address-${field.name}`}
              label={field.label}
              type={field.type ?? 'text'}
              inputMode={field.inputMode}
              autoComplete={field.autoComplete}
              maxLength={field.maxLength}
              value={address[field.name]}
              required
              error={errors[field.name]}
              disabled={disabled}
              onChange={(event) => onChange(field.name, event.currentTarget.value)}
              onBlur={() => onBlur(field.name)}
            />
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={disabled}
          className="min-h-11 rounded-xl border border-[#E5E4DC] px-5 text-sm font-semibold text-[#171717] hover:border-[#171717] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={disabled}
          className="min-h-11 rounded-xl bg-[#171717] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Use this address
        </button>
      </div>
    </form>
  )
}
