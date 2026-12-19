import type { Address, PaymentDetails, PaymentMethodType } from '../types'
import { COD_MAX_AMOUNT } from './pricing'
import { detectCardNetwork } from './payment'

export type FieldErrors = Record<string, string>

// ─── Address validation ───────────────────────────────────────────────────────

const PHONE_REGEX = /^[6-9]\d{9}$/        // 10-digit Indian mobile
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PIN_REGEX   = /^\d{6}$/

/**
 * Validate all seven address fields.
 * Returns an empty object when every field is valid.
 * Returns a map of fieldName → error message for invalid fields.
 */
export function validateAddress(address: Partial<Address>): FieldErrors {
  const errors: FieldErrors = {}

  if (!address.fullName?.trim()) {
    errors.fullName = 'Full name is required'
  }

  if (!address.phone?.trim()) {
    errors.phone = 'Phone number is required'
  } else if (!PHONE_REGEX.test(address.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number'
  }

  if (!address.email?.trim()) {
    errors.email = 'Email is required'
  } else if (!EMAIL_REGEX.test(address.email.trim())) {
    errors.email = 'Enter a valid email address'
  }

  if (!address.street?.trim()) {
    errors.street = 'Street address is required'
  }

  if (!address.city?.trim()) {
    errors.city = 'City is required'
  }

  if (!address.state?.trim()) {
    errors.state = 'State is required'
  }

  if (!address.pin?.trim()) {
    errors.pin = 'PIN code is required'
  } else if (!PIN_REGEX.test(address.pin.trim())) {
    errors.pin = 'Enter a valid 6-digit PIN code'
  }

  return errors
}

// ─── Payment validation ───────────────────────────────────────────────────────

const UPI_ID_REGEX = /^[\w.-]+@[\w]+$/   // basic VPA format: handle@provider

/**
 * Validate payment details for the selected method.
 *
 * @param method  - Selected payment method type
 * @param details - Payment-specific details object
 * @param total   - Final payable amount (used for COD ₹5,000 cap)
 *
 * Returns an empty object when valid, or a FieldErrors map.
 */
export function validatePayment(
  method: PaymentMethodType | null,
  details: Partial<PaymentDetails> | null,
  total: number,
): FieldErrors {
  const errors: FieldErrors = {}

  if (!method) {
    errors.method = 'Please select a payment method'
    return errors
  }

  if (method === 'cod') {
    if (total > COD_MAX_AMOUNT) {
      errors.method = `Cash on Delivery is not available for orders above ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(COD_MAX_AMOUNT)}`
    }
    return errors
  }

  if (method === 'upi') {
    const upiId = details?.method === 'upi' ? details.upiId : undefined
    if (!upiId?.trim()) {
      errors.upiId = 'UPI ID or app selection is required'
    } else if (!UPI_ID_REGEX.test(upiId.trim())) {
      errors.upiId = 'Enter a valid UPI ID (e.g. name@upi)'
    }
    return errors
  }

  if (method === 'card') {
    const card = details?.method === 'card' ? details : null
    const digits = (card?.number ?? '').replace(/\D/g, '')
    if (!digits) {
      errors.number = 'Card number is required'
    } else if (digits.length !== 16) {
      errors.number = 'Enter a valid 16-digit card number'
    } else if (detectCardNetwork(digits) === 'unknown') {
      errors.number = 'Use a supported Visa, Mastercard, or RuPay demo number'
    }

    if (!card?.expiry?.trim()) {
      errors.expiry = 'Expiry date is required'
    } else if (!/^\d{2}\/\d{2}$/.test(card.expiry.trim())) {
      errors.expiry = 'Enter expiry as MM/YY'
    } else {
      const [mm, yy] = card.expiry.split('/').map(Number)
      if (mm < 1 || mm > 12) {
        errors.expiry = 'Enter a valid expiry month'
      } else if (
        new Date(2000 + yy, mm - 1, 1) <
        new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      ) {
        errors.expiry = 'This card has expired'
      }
    }

    if (!card?.cvv?.trim()) {
      errors.cvv = 'CVV is required'
    } else if (!/^\d{3,4}$/.test(card.cvv.trim())) {
      errors.cvv = 'Enter a valid 3 or 4-digit CVV'
    }

    if (!card?.nameOnCard?.trim()) {
      errors.nameOnCard = 'Name on card is required'
    }

    return errors
  }

  if (method === 'netbanking') {
    const bank = details?.method === 'netbanking' ? details.bank : undefined
    if (!bank?.trim()) {
      errors.bank = 'Please select a bank'
    }
    return errors
  }

  return errors
}

// ─── Coupon input validation ───────────────────────────────────────────────────

/**
 * Validate a manually entered coupon code string before looking it up.
 * Returns an error string, or null if the format looks acceptable.
 */
export function validateCouponInput(code: string): string | null {
  if (!code.trim()) return 'Please enter a coupon code'
  if (code.trim().length < 3) return 'Coupon code is too short'
  return null
}
