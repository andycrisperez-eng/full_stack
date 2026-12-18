import { DECLINED_CARDS, SIMULATE_PAYMENT_REJECTION } from '../data/payments.js'

/** Simula la respuesta del banco: true si rechaza la tarjeta ("4000 0000 0000 0002" o SIMULATE_PAYMENT_REJECTION). */
export function isCardDeclined(cardNumber) {
  if (SIMULATE_PAYMENT_REJECTION) return true
  return DECLINED_CARDS.includes(String(cardNumber ?? '').replace(/\D/g, ''))
}
