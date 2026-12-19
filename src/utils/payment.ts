import type { CardDetails } from '../types'

export type CardNetwork = CardDetails['network']

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

export function detectCardNetwork(value: string): CardNetwork {
  const digits = value.replace(/\D/g, '').slice(0, 16)

  if (digits.startsWith('4')) return 'visa'
  if (/^(60|65|81|82)/.test(digits)) return 'rupay'

  const twoDigitPrefix = Number(digits.slice(0, 2))
  const fourDigitPrefix = Number(digits.slice(0, 4))
  if (
    (twoDigitPrefix >= 51 && twoDigitPrefix <= 55) ||
    (fourDigitPrefix >= 2221 && fourDigitPrefix <= 2720)
  ) {
    return 'mastercard'
  }

  return 'unknown'
}

export function formatCardExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits
}
