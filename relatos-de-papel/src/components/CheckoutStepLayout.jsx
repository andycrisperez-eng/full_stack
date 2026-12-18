import { useCheckout } from '../hooks/useCheckout.js'
import { CheckoutSteps } from './CheckoutSteps.jsx'
import { OrderSummary } from './OrderSummary.jsx'

/**
 * Estructura común de los pasos de compra: título y pasos a la izquierda,
 * "Resumen del pedido" a la derecha (debajo en pantallas pequeñas).
 *
 * @param {object} props
 * @param {string} props.title
 * @param {1 | 2 | 3} props.step
 * @param {import('react').ReactNode} props.action Botón del resumen ("Continuar al pago", "Confirmar pago"...).
 * @param {import('react').ReactNode} props.children Contenido del paso.
 */
export function CheckoutStepLayout({ title, step, action, children }) {
  const { discount } = useCheckout()

  return (
    <div className="checkout">
      <div className="checkout-main">
        <h1 className="checkout-title">{title}</h1>
        <CheckoutSteps current={step} />
        {children}
      </div>

      <div className="checkout-aside">
        <OrderSummary discount={discount} action={action} />
      </div>
    </div>
  )
}
