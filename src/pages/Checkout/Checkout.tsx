import { Navigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import AddressSection from './components/AddressSection'
import CheckoutHeader from './components/CheckoutHeader'
import OrderSummary from './components/OrderSummary'
import PaymentMethodSelector from './components/PaymentMethodSelector'
import { useCheckout } from './hooks/useCheckout'

export default function Checkout() {
  const checkout = useCheckout()
  const reducedMotion = useReducedMotion()

  if (checkout.items.length === 0 && !checkout.isSubmitting) {
    return <Navigate to="/" replace />
  }

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.24 }}
      className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8"
    >
      <CheckoutHeader />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="order-2 space-y-8 lg:order-1">
          {checkout.submissionError && (
            <p className="rounded-xl border border-[#FF7043]/40 bg-[#FFF7ED] px-4 py-3 text-sm font-medium text-[#9A3412]" role="alert">
              {checkout.submissionError}
            </p>
          )}
          <AddressSection
            address={checkout.address}
            draft={checkout.addressDraft}
            mode={checkout.addressMode}
            errors={checkout.addressErrors}
            onEdit={checkout.startEditingAddress}
            onAddNew={checkout.startAddingAddress}
            onChange={checkout.changeAddressField}
            onBlur={checkout.blurAddressField}
            onSubmit={checkout.saveAddress}
            onCancel={checkout.cancelAddress}
            disabled={checkout.isSubmitting}
          />
          <PaymentMethodSelector
            method={checkout.paymentMethod}
            details={checkout.paymentDetails}
            total={checkout.summary.total}
            errors={checkout.paymentErrors}
            onMethodChange={checkout.selectPaymentMethod}
            onDetailsChange={checkout.changePaymentDetails}
            onFieldBlur={checkout.blurPaymentField}
            disabled={checkout.isSubmitting}
          />
        </div>
        <div className="order-1 lg:order-2">
          <OrderSummary
            canPlaceOrder={checkout.canPlaceOrder}
            isSubmitting={checkout.isSubmitting}
            onPlaceOrder={checkout.handlePlaceOrder}
          />
        </div>
      </div>
    </motion.div>
  )
}
