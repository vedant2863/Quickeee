import { useCallback, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../../store/useStore'
import type { Address, PaymentDetails, PaymentMethodType } from '../../../types'
import { buildOrder } from '../../../utils/order'
import { calcPriceSummary } from '../../../utils/pricing'
import { validateAddress, validatePayment, type FieldErrors } from '../../../utils/validate'

type AddressMode = 'saved' | 'edit' | 'new'
export type PaymentFieldName = 'upiId' | 'number' | 'expiry' | 'cvv' | 'nameOnCard' | 'bank'

const EMPTY_ADDRESS: Address = {
  fullName: '',
  phone: '',
  email: '',
  street: '',
  city: '',
  state: '',
  pin: '',
}

const ADDRESS_FIELDS: Array<keyof Address> = [
  'fullName',
  'phone',
  'email',
  'street',
  'city',
  'state',
  'pin',
]

const PAYMENT_FIELDS: PaymentFieldName[] = [
  'upiId',
  'number',
  'expiry',
  'cvv',
  'nameOnCard',
  'bank',
]

function visibleErrors(
  errors: FieldErrors,
  touched: Record<string, boolean>,
  submitted: boolean,
): FieldErrors {
  return Object.fromEntries(
    Object.entries(errors).filter(([field]) => submitted || touched[field]),
  )
}

function copyCartSnapshot(items: ReturnType<typeof useStore.getState>['items']) {
  return items.map((item) => ({
    ...item,
    product: { ...item.product },
    selectedVariant: item.selectedVariant ? { ...item.selectedVariant } : null,
  }))
}

export function useCheckout() {
  const navigate = useNavigate()
  const items = useStore((state) => state.items)
  const activeCoupon = useStore((state) => state.activeCoupon)
  const address = useStore((state) => state.address)
  const paymentMethod = useStore((state) => state.paymentMethod)
  const paymentDetails = useStore((state) => state.paymentDetails)
  const setAddress = useStore((state) => state.setAddress)
  const setPaymentMethod = useStore((state) => state.setPaymentMethod)
  const setPaymentDetails = useStore((state) => state.setPaymentDetails)

  const [addressMode, setAddressMode] = useState<AddressMode>('saved')
  const [addressDraft, setAddressDraft] = useState<Address>(address)
  const [addressTouched, setAddressTouched] = useState<Record<string, boolean>>({})
  const [addressSubmitted, setAddressSubmitted] = useState(false)
  const [paymentTouched, setPaymentTouched] = useState<Record<string, boolean>>({})
  const [paymentSubmitted, setPaymentSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState<string | null>(null)
  const submissionLock = useRef(false)

  const summary = useMemo(
    () => calcPriceSummary(items, activeCoupon),
    [items, activeCoupon],
  )
  const allAddressErrors = useMemo(() => validateAddress(addressDraft), [addressDraft])
  const allPaymentErrors = useMemo(
    () => validatePayment(paymentMethod, paymentDetails, summary.total),
    [paymentMethod, paymentDetails, summary.total],
  )
  const addressErrors = useMemo(
    () => visibleErrors(allAddressErrors, addressTouched, addressSubmitted),
    [allAddressErrors, addressTouched, addressSubmitted],
  )
  const paymentErrors = useMemo(
    () => visibleErrors(allPaymentErrors, paymentTouched, paymentSubmitted),
    [allPaymentErrors, paymentTouched, paymentSubmitted],
  )
  const isAddressValid =
    addressMode === 'saved' && Object.keys(validateAddress(address)).length === 0
  const isPaymentValid = Object.keys(allPaymentErrors).length === 0
  const canPlaceOrder = items.length > 0 && isAddressValid && isPaymentValid && !isSubmitting

  const startEditingAddress = useCallback(() => {
    setAddressDraft(address)
    setAddressMode('edit')
    setAddressTouched({})
    setAddressSubmitted(false)
  }, [address])

  const startAddingAddress = useCallback(() => {
    setAddressDraft(EMPTY_ADDRESS)
    setAddressMode('new')
    setAddressTouched({})
    setAddressSubmitted(false)
  }, [])

  const cancelAddress = useCallback(() => {
    setAddressDraft(address)
    setAddressMode('saved')
    setAddressTouched({})
    setAddressSubmitted(false)
  }, [address])

  const changeAddressField = useCallback((field: keyof Address, value: string) => {
    setAddressDraft((current) => ({ ...current, [field]: value }))
  }, [])

  const blurAddressField = useCallback((field: keyof Address) => {
    setAddressTouched((current) => ({ ...current, [field]: true }))
  }, [])

  const saveAddress = useCallback(() => {
    setAddressSubmitted(true)
    if (Object.keys(validateAddress(addressDraft)).length > 0) return
    setAddress(addressDraft)
    setAddressMode('saved')
    setAddressTouched({})
    setAddressSubmitted(false)
  }, [addressDraft, setAddress])

  const selectPaymentMethod = useCallback((method: PaymentMethodType) => {
    setPaymentMethod(method)
    if (method === 'cod') setPaymentDetails({ method: 'cod' })
    setPaymentTouched({})
    setPaymentSubmitted(false)
    setSubmissionError(null)
  }, [setPaymentDetails, setPaymentMethod])

  const changePaymentDetails = useCallback((details: PaymentDetails) => {
    setPaymentDetails(details)
    setSubmissionError(null)
  }, [setPaymentDetails])

  const blurPaymentField = useCallback((field: PaymentFieldName) => {
    setPaymentTouched((current) => ({ ...current, [field]: true }))
  }, [])

  const handlePlaceOrder = useCallback(async () => {
    if (submissionLock.current) return

    const current = useStore.getState()
    const currentSummary = calcPriceSummary(current.items, current.activeCoupon)
    const currentAddressErrors = validateAddress(current.address)
    const currentPaymentErrors = validatePayment(
      current.paymentMethod,
      current.paymentDetails,
      currentSummary.total,
    )

    if (
      addressMode !== 'saved' ||
      current.items.length === 0 ||
      !current.paymentMethod ||
      Object.keys(currentAddressErrors).length > 0 ||
      Object.keys(currentPaymentErrors).length > 0
    ) {
      setAddressSubmitted(true)
      setAddressTouched(Object.fromEntries(ADDRESS_FIELDS.map((field) => [field, true])))
      setPaymentSubmitted(true)
      setPaymentTouched(Object.fromEntries(PAYMENT_FIELDS.map((field) => [field, true])))
      return
    }

    submissionLock.current = true
    setIsSubmitting(true)
    setSubmissionError(null)

    const snapshot = {
      items: copyCartSnapshot(current.items),
      address: { ...current.address },
      paymentMethod: current.paymentMethod,
      coupon: current.activeCoupon ? { ...current.activeCoupon } : null,
    }

    let orderPlaced = false
    try {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 1500))
      const order = buildOrder(snapshot)
      useStore.getState().setOrder(order)
      orderPlaced = true
      navigate('/order-success', { replace: true })
    } catch {
      setSubmissionError('We could not complete this mock order. Please try again.')
    } finally {
      if (!orderPlaced) {
        submissionLock.current = false
        setIsSubmitting(false)
      }
    }
  }, [addressMode, navigate])

  return {
    items,
    address,
    addressDraft,
    addressMode,
    addressErrors,
    paymentMethod,
    paymentDetails,
    paymentErrors,
    summary,
    canPlaceOrder,
    isSubmitting,
    submissionError,
    startEditingAddress,
    startAddingAddress,
    cancelAddress,
    changeAddressField,
    blurAddressField,
    saveAddress,
    selectPaymentMethod,
    changePaymentDetails,
    blurPaymentField,
    handlePlaceOrder,
  }
}
