const priceFormatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

/** 12.9 → "12,90 €" */
export function formatPrice(value) {
  return priceFormatter.format(value)
}

/** Minúsculas y sin tildes, para comparar textos: "Ficción" → "ficcion". */
export function normalizeText(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}
