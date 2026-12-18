import { useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import peopleSafe from '../assets/icons/people-safe.svg'
import { CheckoutButton } from '../components/CheckoutButton.jsx'
import { CheckoutField } from '../components/CheckoutField.jsx'
import { CheckoutStepLayout } from '../components/CheckoutStepLayout.jsx'
import { PaymentRejectedDrawer } from '../components/PaymentRejectedDrawer.jsx'
import { useCart } from '../hooks/useCart.js'
import { useCheckout } from '../hooks/useCheckout.js'
import { isCardDeclined } from '../utils/payment.js'
import { registrarPedido } from '../utils/orderStorage.js'

const FORM_ID = 'payment-form'

const METHODS = [
  { value: 'card', label: 'Tarjeta de crédito o débito' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'other', label: 'Otros métodos' },
]

/** Texto para los métodos sin formulario propio. */
const METHOD_NOTES = {
  paypal: 'Al confirmar te llevaremos a PayPal para completar el pago.',
  other: 'Al confirmar te enviaremos por correo las instrucciones para completar el pago.',
}

/**
 * P7 – Método de pago, con el panel "Pago rechazado" si el banco rechaza la tarjeta.
 * Los datos de la tarjeta solo viven en el formulario: no se guardan en ningún estado ni almacenamiento.
 */
export function CheckoutPayment() {
  const navigate = useNavigate()
  const { 
    items,
    total,
    hasUnavailableItems,
    clearCart
} = useCart()

  const { shipping, discount } = useCheckout()
  const [method, setMethod] = useState('card')
  const [rejected, setRejected] = useState(false)
  const formRef = useRef(null)

  // Sin datos de envío o con libros agotados, el usuario vuelve al paso 1 (P6 / P6c).
  if (!shipping || hasUnavailableItems) return <Navigate to="/checkout" replace />


  function handleSubmit(event) {

      event.preventDefault()

      const cardNumber = new FormData(
          event.currentTarget
      ).get('cardNumber')

      if (method === 'card' && isCardDeclined(cardNumber)) {
          setRejected(true)
          return
      }

      const user = JSON.parse(
          sessionStorage.getItem('user')
      )

      const totalFinal = Math.max(
          0,
          Math.round((total - discount) * 100) / 100
      )

      let pedido

      try {
          pedido = registrarPedido({
              userEmail: user?.email,
              items,
              total: totalFinal
          })
      } catch (error) {
          window.alert(error.message)
          return
      }

      window.alert('Tu pedido se ha realizado correctamente.')

      clearCart()

      navigate('/home', {
          replace: true,
          state: {
              pedidoConfirmadoId: pedido.id
          }
      })
  }


  // "Reintentar pago": vuelve al número de tarjeta para revisarlo y confirmar otra vez
  function reviewCard() {
    formRef.current.elements.namedItem('cardNumber')?.focus()
  }

  // "Cambiar método de pago": vuelve a la elección de tarjeta / PayPal / otros
  function chooseOtherMethod() {
    formRef.current.querySelector('input[name="method"]:checked')?.focus()
  }

  // "Cancelar compra": TODO (P8): ir a "Compra cancelada" cuando exista. El carrito se conserva.
  function cancelPurchase() {
    navigate('/compra-cancelada', { replace: true })
  }

  const action = (
    <CheckoutButton type="submit" form={FORM_ID}>
      Confirmar pago
    </CheckoutButton>
  )

  return (
    <CheckoutStepLayout title="Método de pago" step={2} action={action}>
      <form ref={formRef} id={FORM_ID} onSubmit={handleSubmit}>
        <fieldset className="payment-methods">
          <legend className="checkout-sr-only">Forma de pago</legend>
          <div className="payment-methods-options">
            {METHODS.map((option) => (
              <label key={option.value} className="payment-method">
                <input
                  type="radio"
                  name="method"
                  value={option.value}
                  checked={method === option.value}
                  onChange={() => setMethod(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <section aria-labelledby="payment-title" className="checkout-card payment-card">
          {method === 'card' ? (
            <>
              <h2 id="payment-title" className="checkout-card-title">
                Datos de la Tarjeta
              </h2>
              <div className="checkout-fields">
                <CheckoutField label="Titular" name="cardHolder" autoComplete="cc-name" placeholder="Pablo Pérez" required />
                <CheckoutField
                  label="Documento de identidad"
                  name="idDocument"
                  inputMode="numeric"
                  placeholder="1712345678"
                  required
                />
                <CheckoutField
                  label="Número de tarjeta"
                  name="cardNumber"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="4532 •••• •••• 1234"
                  pattern="[0-9 ]{13,23}"
                  title="Entre 13 y 19 dígitos"
                  required
                  wide
                />
                <CheckoutField
                  label="Caducidad"
                  name="cardExpiry"
                  autoComplete="cc-exp"
                  placeholder="MM/AA"
                  pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                  title="Mes y año: MM/AA"
                  required
                />
                <CheckoutField
                  label="CVV"
                  name="cardCvv"
                  type="password"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="•••"
                  pattern="[0-9]{3,4}"
                  maxLength={4}
                  title="3 o 4 dígitos"
                  required
                />
              </div>
            </>
          ) : (
            <>
              <h2 id="payment-title" className="checkout-card-title">
                {METHODS.find((option) => option.value === method).label}
              </h2>
              <p className="payment-note">{METHOD_NOTES[method]}</p>
            </>
          )}
        </section>
      </form>

      <p className="secure-payment">
        <span className="secure-payment-icon">
          <img src={peopleSafe} alt="" aria-hidden="true" />
        </span>
        Pago seguro: tus datos se envían cifrados.
      </p>

      <PaymentRejectedDrawer
        open={rejected}
        onClose={() => setRejected(false)}
        onRetry={reviewCard}
        onChangeMethod={chooseOtherMethod}
        onCancel={cancelPurchase}
      />
    </CheckoutStepLayout>
  )
}
