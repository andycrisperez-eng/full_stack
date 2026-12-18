import { useEffect, useState } from 'react'
import CartContext from './cart-context.js'
import { mergeCart, readCart, saveCart } from '../utils/cart.js'

function currentEmail() {
  try {
    const user = JSON.parse(sessionStorage.getItem('user'))
    return user?.name && user.email ? user.email : null
  } catch {
    return null
  }
}

export function CartProvider({ children }) {
  const [email, setEmail] = useState(currentEmail)
  const [items, setItems] = useState(() => readCart(email))
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    saveCart(email, items)
  }, [email, items])

  function changeAccount(nextEmail) {
    if (email === nextEmail) return
    const saved = readCart(nextEmail)
    if (!email && nextEmail) {
      setItems(mergeCart(saved, items))
      saveCart(null, [])
    } else {
      setItems(saved)
    }
    setEmail(nextEmail)
    setIsOpen(false)
  }

  function addItem(book, quantity, format) {
    if (book.stock > 0) {
      setItems((current) => mergeCart(current, [{ id: book.id, quantity, format }]))
    }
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

  function clearCart() {
    setItems([])
    closeCart()
  }

  const count = items.reduce((total, item) => total + item.quantity, 0)
  const available = items.filter((item) => item.quantity <= item.stock)
  const hasUnavailableItems = available.length !== items.length
  const subtotal = available.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100
  const shipping = available.some((item) => item.format === 'fisico') ? 3 : 0
  const total = subtotal + shipping
  const canCheckout = items.length > 0 && !hasUnavailableItems

  return (
    <CartContext.Provider value={{
      items, count, subtotal, shipping, total, canCheckout, hasUnavailableItems,
      addItem, updateQuantity, removeItem, clearCart, changeAccount, isOpen, openCart, closeCart,
    }}>
      {children}
    </CartContext.Provider>
  )
}
