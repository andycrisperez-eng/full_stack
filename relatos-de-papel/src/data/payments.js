/**
 * Simula que el banco rechaza el pago: con true se rechaza cualquier tarjeta
 * y aparece el panel "Pago rechazado". PayPal y otros métodos se siguen aceptando.
 * Con false solo se rechazan las tarjetas de DECLINED_CARDS.
 */
export const SIMULATE_PAYMENT_REJECTION = false

/**
 * Tarjetas de prueba que el banco rechaza (solo dígitos).
 * 4000 0000 0000 0002 es la tarjeta de "pago rechazado" que usan las pasarelas de pago en sus pruebas.
 */
export const DECLINED_CARDS = ['4000000000000002']
