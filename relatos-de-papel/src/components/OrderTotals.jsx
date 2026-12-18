import { useCart } from '../hooks/useCart.js'
import { formatPrice } from '../utils/format.js'

export function OrderTotals() {
  const { subtotal, shipping, total } = useCart()
  return (
    <dl className="space-y-2">
      <div className="flex justify-between gap-4">
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt>Envío</dt>
        <dd>{formatPrice(shipping)}</dd>
      </div>
      <div className="flex justify-between gap-4 border-t border-border pt-2 text-lg font-bold">
        <dt>Total</dt>
        <dd>{formatPrice(total)}</dd>
      </div>
    </dl>
  )
}
