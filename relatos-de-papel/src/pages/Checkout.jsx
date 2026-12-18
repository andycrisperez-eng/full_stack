import { Link, useNavigate } from 'react-router-dom'
import { BookCover } from '../components/BookCover.jsx'
import { OrderTotals } from '../components/OrderTotals.jsx'
import { useCart } from '../hooks/useCart.js'
import { Button } from '../libs/ui/index.js'
import { formatPrice } from '../utils/format.js'

export function Checkout() {
  const { items, canCheckout, openCart, clearCart, total } = useCart()
  const navigate = useNavigate()

  function pay() {
    if (!canCheckout) return
    window.alert('Tu pedido se ha realizado correctamente.')
    clearCart()
    navigate('/home', { replace: true })
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-7">
      <Link to="/home" className="underline underline-offset-4">Volver al catálogo</Link>
      <h1 className="my-6 text-3xl font-bold">Resumen del pedido</h1>
      {items.length === 0 ? <p>Tu carrito está vacío.</p> : (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
          <ul className="divide-y divide-border border-y border-border">
            {items.map((item) => (
              <li key={item.id + item.format} className="grid grid-cols-[4rem_1fr_auto] gap-4 py-5">
                <BookCover book={item} className="rounded-sm" />
                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-muted-foreground">{item.author}</p>
                  <p>{item.format === 'digital' ? 'Digital' : 'Físico'} · {item.quantity} × {formatPrice(item.price)}</p>
                </div>
                <strong>{item.quantity > item.stock ? 'Agotado' : formatPrice(item.quantity * item.price)}</strong>
              </li>
            ))}
          </ul>
          <div className="grid gap-5 rounded-lg bg-muted p-5">
            <OrderTotals />
            {!canCheckout && <p role="alert">Retira los artículos agotados para continuar.</p>}
            <Button severity="contrast" rounded disabled={!canCheckout} onClick={pay}>
              Pagar {formatPrice(total)}
            </Button>
            <button type="button" className="underline underline-offset-4" onClick={openCart}>Editar carrito</button>
          </div>
        </div>
      )}
    </section>
  )
}
