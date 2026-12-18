import { useEffect } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Minus, Plus, Trash2, X } from 'lucide-react'
import { useCart } from '../hooks/useCart.js'
import { Button } from '../libs/ui/index.js'
import { BookCover } from '../components/BookCover.jsx'
import { formatPrice } from '../utils/format.js'

const SHIPPING_COST = 3

export function Cart() {
  const navigate = useNavigate()
  const { items, count, updateQuantity, removeItem, isOpen, closeCart } = useCart()
  const availableItems = items.filter((item) => item.stock > 0 && item.quantity <= item.stock)
  const hasUnavailableItems = availableItems.length !== items.length
  const subtotal = availableItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = availableItems.length > 0 ? SHIPPING_COST : 0
  const total = subtotal + shipping

  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') closeCart()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, closeCart])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={closeCart}>
      <button
        type="button"
        aria-label="Cerrar carrito desde el fondo"
        className="absolute inset-0 cursor-default bg-foreground/35"
        onClick={closeCart}
      />
      <aside
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="relative flex h-full w-full max-w-xl flex-col bg-surface px-5 py-6 text-foreground shadow-2xl sm:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex shrink-0 items-center justify-between gap-4">
          <h1 id="cart-title" className="text-3xl font-bold">Tu carrito ({count})</h1>
          <Button
            variant="clean"
            severity="contrast"
            size="lg"
            icon={X}
            aria-label="Cerrar carrito"
            onClick={closeCart}
          />
        </div>

        {hasUnavailableItems && (
          <p role="alert" className="mb-5 shrink-0 text-danger">
            ⚠ Un producto se agotó. Elimínalo para continuar.
          </p>
        )}

        {items.length === 0 ? (
          <div className="flex min-h-56 flex-1 flex-col items-center justify-center gap-4 border-y border-border py-8 text-center">
            <p>Tu carrito está vacío.</p>
            <CatalogLink onNavigate={closeCart} />
          </div>
        ) : (
          <>
            <ul className="min-h-0 flex-1 divide-y divide-border overflow-y-auto border-y border-border">
            {items.map((item) => {
              const unavailable = item.stock <= 0 || item.quantity > item.stock

              return (
                <li key={`${item.id}-${item.format}`} className="grid grid-cols-[64px_minmax(0,1fr)_auto] gap-4 py-5 sm:grid-cols-[88px_minmax(0,1fr)_auto] sm:gap-6">
                  <BookCover book={item} className="rounded-sm" />
                  <div className="min-w-0">
                    <h2 className={`font-semibold ${unavailable ? 'line-through' : ''}`}>{item.title}</h2>
                    <p className={unavailable ? 'text-danger' : 'text-muted-foreground'}>
                      {item.author} · {item.format === 'digital' ? 'Digital' : 'Físico'}
                    </p>
                    {unavailable ? (
                      <p className="mt-1 text-danger">Agotado · no disponible</p>
                    ) : (
                      <div className="mt-3 flex items-center gap-2">
                        <Button
                          variant="outline"
                          severity="muted"
                          size="sm"
                          icon={Minus}
                          aria-label={`Reducir cantidad de ${item.title}`}
                          disabled={item.quantity <= 1}
                          onClick={() => updateQuantity(item.id, item.format, item.quantity - 1)}
                        />
                        <output aria-label={`Cantidad de ${item.title}`} className="min-w-6 text-center">{item.quantity}</output>
                        <Button
                          variant="outline"
                          severity="muted"
                          size="sm"
                          icon={Plus}
                          aria-label={`Aumentar cantidad de ${item.title}`}
                          disabled={item.quantity >= item.stock}
                          onClick={() => updateQuantity(item.id, item.format, item.quantity + 1)}
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end justify-between gap-3">
                    <Button
                      variant="clean"
                      severity="danger"
                      size="md"
                      icon={Trash2}
                      aria-label={`Eliminar ${item.title} del carrito`}
                      onClick={() => removeItem(item.id, item.format)}
                    />
                    {!unavailable && <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>}
                  </div>
                </li>
              )
            })}
            </ul>

            <div className="ml-auto mt-5 w-full max-w-sm shrink-0 border-t border-border pt-4">
              <dl className="space-y-2">
              <div className="flex justify-between gap-4">
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Envío</dt>
                <dd>{formatPrice(shipping)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-2 text-lg font-bold">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
              </dl>
            </div>

            <div className="mt-5 flex shrink-0 flex-wrap justify-between gap-3">
              <CatalogLink onNavigate={closeCart} />
              <Button
              icon={ArrowRight}
              iconPosition="right"
              severity="contrast"
              size="lg"
              rounded
              disabled={hasUnavailableItems || availableItems.length === 0}
                onClick={() => {
                  closeCart()
                  navigate('/login')
                }}
              >
                Tramitar pedido
              </Button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function CatalogLink({ onNavigate }) {
  return (
    <RouterLink
      to="/home"
      onClick={onNavigate}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-foreground px-4 font-medium hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <BookOpen size={18} aria-hidden="true" />
      Ver catálogo
    </RouterLink>
  )
}