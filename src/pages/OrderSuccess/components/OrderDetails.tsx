import type { Order } from '../../../types'
import DeliveryDetails from './DeliveryDetails'
import OrderItems from './OrderItems'
import PaymentDetails from './PaymentDetails'

interface OrderDetailsProps {
  order: Order
}

export default function OrderDetails({ order }: OrderDetailsProps) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
      <OrderItems items={order.items} />
      <div className="space-y-5">
        <PaymentDetails
          paymentMethod={order.paymentMethod}
          status={order.status}
          total={order.total}
        />
        <DeliveryDetails
          address={order.address}
          estimatedDelivery={order.estimatedDelivery}
        />
      </div>
    </div>
  )
}
