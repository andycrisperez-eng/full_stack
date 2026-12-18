import { useState } from 'react'
import CartContext from './cart-context.js'

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  function addItem(book, quantity, format) {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === book.id && item.format === format,
      )
      const currentQuantity = existingItem?.quantity ?? 0
      const nextQuantity = Math.min(currentQuantity + quantity, book.stock)

      if (nextQuantity === currentQuantity) return currentItems

      if (existingItem) {
        return currentItems.map((item) =>
          item === existingItem ? { ...item, quantity: nextQuantity } : item,
        )
      }

      return [...currentItems, { ...book, format, quantity: nextQuantity }]
    })
  }

  function updateQuantity(itemId, format, quantity) {
    setItems((currentItems) => currentItems.map((item) => {
      if (item.id !== itemId || item.format !== format) return item

      return {
        ...item,
        quantity: Math.max(1, Math.min(quantity, item.stock)),
      }
    }))
  }

  function removeItem(itemId, format) {
    setItems((currentItems) => currentItems.filter(
      (item) => item.id !== itemId || item.format !== format,
    ))
  }

  function openCart() {
    setIsOpen(true)
  }

  function closeCart() {
    setIsOpen(false)
  }

  const count = items.reduce((total, item) => total + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, count, total, addItem, updateQuantity, removeItem, isOpen, openCart, closeCart }}>
      {children}
    </CartContext.Provider>
  )
}