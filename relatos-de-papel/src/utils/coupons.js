import { COUPON_DISCOUNT, VALID_COUPONS } from '../data/coupons.js'

/** " lector10 " → { code: 'LECTOR10', rate: COUPON_DISCOUNT }; null si el cupón no es válido. */
export function findCoupon(code) {
  const normalized = code.trim().toUpperCase()
  return VALID_COUPONS.includes(normalized) ? { code: normalized, rate: COUPON_DISCOUNT } : null
}

/** Descuento redondeado al céntimo: 22.89 con un 10 % → 2.29. Sin cupón, 0. */
export function getDiscount(subtotal, coupon) {
  if (!coupon) return 0
  return Math.round(Math.round(subtotal * 100) * coupon.rate) / 100
}
