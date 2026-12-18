import { BOOKS } from '../data/books.js'

const key = (email) => 'relatos:cart:' + (email || 'guest')

export function readCart(email) {
  try {
    const saved = JSON.parse(localStorage.getItem(key(email)))
    return Array.isArray(saved) ? mergeCart([], saved) : []
  } catch {
    return []
  }
}

export function saveCart(email, items) {
  try {
    if (!items.length) {
      localStorage.removeItem(key(email))
      return
    }
    const lines = items.map(({ id, quantity, format }) => ({ id, quantity, format }))
    localStorage.setItem(key(email), JSON.stringify(lines))
  } catch {
    // El carrito sigue funcionando en memoria si el navegador bloquea el almacenamiento.
  }
}

export function mergeCart(current, incoming) {
  const result = [...current]
  for (const line of incoming) {
    if (!line || !Number.isSafeInteger(line.quantity) || line.quantity < 1) continue
    const { id, format } = line
    if (format !== 'digital' && format !== 'fisico') continue
    const book = BOOKS.find((entry) => entry.id === id)
    if (!book) continue
    const index = result.findIndex((item) => item.id === id && item.format === format)
    const quantity = (result[index]?.quantity ?? 0) + line.quantity
    const item = { ...book, format, quantity: book.stock ? Math.min(quantity, book.stock) : quantity }
    if (index === -1) result.push(item)
    else result[index] = item
  }
  return result
}
