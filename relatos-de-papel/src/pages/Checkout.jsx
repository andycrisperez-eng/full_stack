import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { getDiscount } from '../utils/coupons.js'

import '../styles/Checkout.css'

/**
 * Proceso de compra (P6 envío → P7 pago).
 * Guarda los datos de envío y el cupón mientras el usuario pasa de un paso a otro
 * y se los da a cada paso con useCheckout().
 */
export function Checkout() {
  const { items, subtotal } = useCart()
  const [shipping, setShipping] = useState(null)
  const [coupon, setCoupon] = useState(null)

  if (items.length === 0) {
    return (
      <section className="checkout-empty">
        <h1 className="checkout-title">Pasos de compra</h1>
        <p>Tu carrito está vacío.</p>
        <Link to="/home">Volver al catálogo</Link>
      </section>
    )
  }

  const discount = getDiscount(subtotal, coupon)

  return <Outlet context={{ shipping, setShipping, coupon, setCoupon, discount }} />
}
