import { MapPin, Pencil, Plus } from 'lucide-react'
import type { Address } from '../../../types'

interface SavedAddressCardProps {
  address: Address
  onEdit: () => void
  onAddNew: () => void
  disabled?: boolean
}

export default function SavedAddressCard({
  address,
  onEdit,
  onAddNew,
  disabled = false,
}: SavedAddressCardProps) {
  return (
    <div className="rounded-2xl border border-[#E5E4DC] bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 rounded-xl bg-[#D9FF43]/50 p-2" aria-hidden="true">
          <MapPin size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-lg font-bold text-[#171717]">{address.fullName}</h3>
            <span className="rounded-full bg-[#F8F7F0] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#6B7280]">
              Delivery address
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-[#4B5563]">
            {address.street}, {address.city}, {address.state} {address.pin}
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            {address.phone} <span aria-hidden="true">·</span> {address.email}
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-3 border-t border-[#E5E4DC] pt-4">
        <button
          type="button"
          onClick={onEdit}
          disabled={disabled}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#E5E4DC] px-4 text-sm font-semibold text-[#171717] transition-colors hover:border-[#171717] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Pencil size={15} aria-hidden="true" />
          Edit address
        </button>
        <button
          type="button"
          onClick={onAddNew}
          disabled={disabled}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#F8F7F0] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={16} aria-hidden="true" />
          Add new address
        </button>
      </div>
    </div>
  )
}
