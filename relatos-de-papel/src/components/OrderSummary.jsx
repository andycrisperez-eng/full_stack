import { useCart } from '../hooks/useCart.js'
import { formatPrice } from '../utils/format.js'

const FORMAT_LABELS = { fisico: 'Físico', digital: 'Digital' }
const titleList = new Intl.ListFormat('es', { type: 'conjunction' })

/** Mismo criterio que CartContext: no hay stock para la cantidad pedida. */
function isSoldOut(item) {
  return item.quantity > item.stock
}

/** «Aura» se ha agotado... / «Aura» y «Dune» se han agotado... */
function soldOutMessage(items) {
  const titles = [...new Set(items.map((item) => `«${item.title}»`))]
  const verb = titles.length === 1 ? 'se ha agotado' : 'se han agotado'
  return `${titleList.format(titles)} ${verb} mientras completabas tu pedido`
}

/**
 * Tarjeta "Resumen del pedido" de los pasos de compra.
 * Tacha en rojo los libros agotados y avisa de ellos.
 *
 * @param {object} props
 * @param {number} props.discount Descuento del cupón (0 si no hay).
 * @param {import('react').ReactNode} props.action Botón del paso actual, abajo a la derecha.
 */
export function OrderSummary({ discount, action }) {
  const { items, subtotal, shipping, total } = useCart()
  const soldOut = items.filter(isSoldOut)
  const finalTotal = (Math.round(total * 100) - Math.round(discount * 100)) / 100

  return (
    <aside aria-labelledby="order-summary-title" className="order-summary">
      <h2 id="order-summary-title">Resumen del pedido</h2>

      <ul className="order-summary-items">
        {items.map((item) => {
          const unavailable = isSoldOut(item)

          return (
            <li key={`${item.id}-${item.format}`} className={unavailable ? 'is-sold-out' : undefined}>
              <span>
                {item.title} ({FORMAT_LABELS[item.format]})
                {item.quantity > 1 && ` × ${item.quantity}`}
                {unavailable && <span className="checkout-sr-only"> (agotado)</span>}
              </span>
              <span className="order-summary-price">{formatPrice(item.price * item.quantity)}</span>
            </li>
          )
        })}
      </ul>

      <dl className="order-summary-totals">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>Cupón</dt>
          <dd>{formatPrice(discount > 0 ? -discount : 0)}</dd>
        </div>
        <div>
          <dt>Envío</dt>
          <dd>{formatPrice(shipping)}</dd>
        </div>
        <div className="order-summary-total">
          <dt>Total</dt>
          <dd>{formatPrice(finalTotal)}</dd>
        </div>
      </dl>

      {soldOut.length > 0 && (
        <p role="alert" className="order-summary-alert">
          {soldOutMessage(soldOut)}
        </p>
      )}

      <div className="order-summary-action">{action}</div>
    </aside>
  )
}
