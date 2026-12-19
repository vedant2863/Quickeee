import type { InputHTMLAttributes } from 'react'

interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string
  label: string
  error?: string
  hint?: string
}

export default function FormField({
  id,
  label,
  error,
  hint,
  className = '',
  required = false,
  ...inputProps
}: FormFieldProps) {
  const describedBy = [
    hint ? `${id}-hint` : undefined,
    error ? `${id}-error` : undefined,
  ].filter(Boolean).join(' ')

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[#171717]">
        {label}
        {required && <span className="ml-1 text-[#FF7043]" aria-hidden="true">*</span>}
      </label>
      <input
        {...inputProps}
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className={`min-h-12 w-full rounded-xl border bg-white px-3 text-sm text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#171717] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#F3F2EC] ${
          error ? 'border-[#FF7043]' : 'border-[#E5E4DC]'
        } ${className}`}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-[#6B7280]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-[#C2410C]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
