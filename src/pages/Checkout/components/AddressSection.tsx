import type { Address } from '../../../types'
import type { FieldErrors } from '../../../utils/validate'
import AddressForm from './AddressForm'
import SavedAddressCard from './SavedAddressCard'

interface AddressSectionProps {
  address: Address
  draft: Address
  mode: 'saved' | 'edit' | 'new'
  errors: FieldErrors
  onEdit: () => void
  onAddNew: () => void
  onChange: (field: keyof Address, value: string) => void
  onBlur: (field: keyof Address) => void
  onSubmit: () => void
  onCancel: () => void
  disabled?: boolean
}

export default function AddressSection({
  address,
  draft,
  mode,
  errors,
  onEdit,
  onAddNew,
  onChange,
  onBlur,
  onSubmit,
  onCancel,
  disabled = false,
}: AddressSectionProps) {
  return (
    <section aria-labelledby="delivery-address-heading" className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6B7280]">01 · Delivery</p>
          <h2 id="delivery-address-heading" className="mt-1 font-display text-2xl font-bold text-[#171717]">
            Where should we send it?
          </h2>
        </div>
      </div>
      {mode === 'saved' ? (
        <SavedAddressCard
          address={address}
          onEdit={onEdit}
          onAddNew={onAddNew}
          disabled={disabled}
        />
      ) : (
        <AddressForm
          address={draft}
          errors={errors}
          mode={mode}
          onChange={onChange}
          onBlur={onBlur}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabled={disabled}
        />
      )}
    </section>
  )
}
