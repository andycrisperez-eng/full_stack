import { useOutletContext } from 'react-router-dom'

/**
 * Estado del proceso de compra que comparte la página Checkout con sus pasos:
 * { shipping, setShipping, coupon, setCoupon, discount }.
 */
export function useCheckout() {
  const checkout = useOutletContext()

  if (!checkout) throw new Error('useCheckout debe usarse dentro de una ruta hija de Checkout')

  return checkout
}
