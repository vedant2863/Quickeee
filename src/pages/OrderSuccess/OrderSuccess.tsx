import { Navigate, useNavigate } from 'react-router-dom'
import ConfirmationHeader from './components/ConfirmationHeader'
import ContinueShoppingButton from './components/ContinueShoppingButton'
import OrderDetails from './components/OrderDetails'
import { useStore } from '../../store/useStore'

export default function OrderSuccess() {
  const order = useStore((state) => state.completedOrder)
  const clearCart = useStore((state) => state.clearCart)
  const clearOrder = useStore((state) => state.clearOrder)
  const navigate = useNavigate()

  if (!order) {
    return <Navigate to="/" replace />
  }

  const handleContinueShopping = () => {
    clearCart()
    clearOrder()
    navigate('/', { replace: true })
  }

  return (
    <section
      aria-labelledby="order-success-title"
      className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8"
    >
      <ConfirmationHeader orderId={order.id} createdAt={order.createdAt} />
      <OrderDetails order={order} />
      <div className="mt-8 flex justify-center">
        <ContinueShoppingButton onContinue={handleContinueShopping} />
      </div>
    </section>
  )
}
