import { useId, useState } from 'react'
import { useCheckout } from '../hooks/useCheckout.js'
import { findCoupon } from '../utils/coupons.js'
import { CheckoutButton } from './CheckoutButton.jsx'

/** "¿Tienes un cupón de descuento?": aplica el cupón al pedido o avisa si no es válido. */
export function CouponForm() {
  const { coupon, setCoupon } = useCheckout()
  const [code, setCode] = useState(coupon?.code ?? '')
  const [status, setStatus] = useState(coupon ? 'applied' : 'idle')
  const inputId = useId()
  const messageId = useId()

  function handleSubmit(event) {
    event.preventDefault()
    const found = findCoupon(code)
    setCoupon(found)
    setStatus(found ? 'applied' : 'invalid')
  }

  return (
    <form onSubmit={handleSubmit} className="coupon-form">
      <label htmlFor={inputId}>¿Tienes un cupón de descuento?</label>

      <div className="coupon-field">
        <input
          id={inputId}
          name="coupon"
          required
          autoComplete="off"
          placeholder="Código del cupón"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          aria-invalid={status === 'invalid' || undefined}
          aria-describedby={messageId}
          className="checkout-input"
        />
        <p id={messageId} aria-live="polite" className="coupon-message">
          {status === 'applied' && coupon && (
            <span className="coupon-applied">✔ Cupón aplicado: −{Math.round(coupon.rate * 100)} %</span>
          )}
          {status === 'invalid' && <span className="coupon-invalid">✖ El cupón no es válido o ha caducado.</span>}
        </p>
      </div>

      <CheckoutButton type="submit" icon="check">
        Aplicar cupón
      </CheckoutButton>
    </form>
  )
}
