import { useNavigate } from 'react-router-dom'
import { CheckoutButton } from '../components/CheckoutButton.jsx'
import { CheckoutField } from '../components/CheckoutField.jsx'
import { CheckoutStepLayout } from '../components/CheckoutStepLayout.jsx'
import { CouponForm } from '../components/CouponForm.jsx'
import { useCart } from '../hooks/useCart.js'
import { useCheckout } from '../hooks/useCheckout.js'

const FORM_ID = 'shipping-form'

/**
 * P6 – Envío y cupón.
 * P6b (cupón no válido) lo muestra CouponForm y P6c (sin stock) el resumen,
 * que además cambia el botón por "Revisar Carrito".
 */
export function CheckoutShipping() {
  const navigate = useNavigate()
  const { hasUnavailableItems, openCart } = useCart()
  const { shipping, setShipping } = useCheckout()

  function handleSubmit(event) {
    event.preventDefault()
    setShipping(Object.fromEntries(new FormData(event.currentTarget)))
    navigate('/checkout/payment')
  }

  const action = hasUnavailableItems ? (
    <CheckoutButton onClick={openCart}>Revisar Carrito</CheckoutButton>
  ) : (
    <CheckoutButton type="submit" form={FORM_ID}>
      Continuar al pago
    </CheckoutButton>
  )

  return (
    <CheckoutStepLayout title="Pasos de compra" step={1} action={action}>
      <form id={FORM_ID} onSubmit={handleSubmit} aria-labelledby="shipping-title" className="checkout-card shipping-form">
        <h2 id="shipping-title" className="checkout-card-title">
          Datos de envío
        </h2>

        <div className="checkout-fields">
          <CheckoutField
            label="Nombre Completo"
            name="name"
            autoComplete="name"
            placeholder="Pablo Pérez"
            defaultValue={shipping?.name}
            required
          />
          <CheckoutField
            label="Teléfono"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="0991234567"
            defaultValue={shipping?.phone}
            required
          />
          <CheckoutField
            label="Dirección"
            name="address"
            autoComplete="street-address"
            placeholder="Av. Amazonas N34-120"
            defaultValue={shipping?.address}
            required
            wide
          />
          <CheckoutField
            label="Ciudad"
            name="city"
            autoComplete="address-level2"
            placeholder="Quito"
            defaultValue={shipping?.city}
            required
          />
          <CheckoutField
            label="Código postal"
            name="postalCode"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="170135"
            defaultValue={shipping?.postalCode}
            required
          />
        </div>
      </form>

      <CouponForm />
    </CheckoutStepLayout>
  )
}
