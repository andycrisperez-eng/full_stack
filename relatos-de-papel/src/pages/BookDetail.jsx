import { useState } from 'react'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { Button } from '../libs/ui/index.js'
import { useCart } from '../hooks/useCart.js'
import { BOOKS } from '../data/books.js'
import { BookCover } from '../components/BookCover.jsx'
import { formatPrice } from '../utils/format.js'

export function BookDetail() {
  const { id } = useParams()
  const book = BOOKS.find((b) => b.id === id)

  if (!book) {
    return (
      <section className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-7">
        <p>Libro no encontrado.</p>
        <RouterLink to="/home" className="mt-4 inline-block underline underline-offset-4">
          Ver catálogo
        </RouterLink>
      </section>
    )
  }

  return <BookDetailContent key={book.id} book={book} />
}

function BookDetailContent({ book }) {
  const { addItem } = useCart()
  const [format, setFormat] = useState(book.format)
  const [quantity, setQuantity] = useState(1)
  const available = book.stock > 0

  return (
    <article className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-7">
      <nav aria-label="Ruta de navegación" className="mb-8 flex flex-wrap items-center gap-2 text-sm">
        <RouterLink to="/home" className="font-medium underline underline-offset-4">Inicio</RouterLink>
        <span aria-hidden="true">&gt;</span>
        <RouterLink to="/home" className="font-medium underline underline-offset-4">Resultados</RouterLink>
        <span aria-hidden="true">&gt;</span>
        <span aria-current="page">{book.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(260px,0.9fr)_1.1fr] lg:gap-10">
        <BookCover book={book} className="mx-auto max-h-170 max-w-110 rounded-sm object-contain" />

        <section aria-labelledby="book-title" className="flex flex-col gap-6">
          <div>
            <h1 id="book-title" className="text-3xl font-bold sm:text-4xl">{book.title}</h1>
            <p className="mt-3 text-lg">{book.author}</p>
            <p className="mt-1 text-muted-foreground">
              {book.genre} · {book.year}{book.pages ? ` · ${book.pages} páginas` : ''}
            </p>
          </div>

          <fieldset>
            <legend className="mb-2 font-semibold">Formato</legend>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="format"
                  value="fisico"
                  checked={format === 'fisico'}
                  onChange={() => setFormat('fisico')}
                />
                Físico
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="format"
                  value="digital"
                  checked={format === 'digital'}
                  onChange={() => setFormat('digital')}
                />
                Digital
              </label>
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center justify-between gap-5 border-y border-border py-5">
            <p className="text-2xl font-bold">{formatPrice(book.price)}</p>
            <div aria-live="polite" className="text-right">
              {available ? (
                <>
                  <p className="font-medium">En stock ({book.stock} unidades)</p>
                  <div className="mt-2 flex items-center justify-end gap-3">
                    <span id="quantity-label">Cantidad:</span>
                    <Button
                      variant="outline"
                      severity="muted"
                      size="sm"
                      icon={Minus}
                      aria-label="Reducir cantidad"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    />
                    <output aria-labelledby="quantity-label" className="min-w-5 text-center">{quantity}</output>
                    <Button
                      variant="outline"
                      severity="muted"
                      size="sm"
                      icon={Plus}
                      aria-label="Aumentar cantidad"
                      disabled={quantity >= book.stock}
                      onClick={() => setQuantity((current) => Math.min(book.stock, current + 1))}
                    />
                  </div>
                </>
              ) : (
                <p className="font-semibold text-danger">Sin stock</p>
              )}
            </div>
          </div>

          {available ? (
            <Button
              icon={ShoppingCart}
              severity="contrast"
              size="lg"
              rounded
              className="self-start"
              onClick={() => addItem(book, quantity, format)}
            >
              Añadir al carrito
            </Button>
          ) : (
            <RouterLink
              to="/home"
              className="inline-flex h-12 items-center justify-center rounded-full border border-foreground px-5 font-medium transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Ver catálogo
            </RouterLink>
          )}
        </section>
      </div>

      <section className="mt-10 grid gap-8 border-t border-border pt-7 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h2 className="text-2xl font-bold">Sinopsis</h2>
          <p className="mt-4 leading-relaxed">{book.description}</p>
        </div>
        {book.reviews?.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold">Reseñas ({book.reviews.length})</h2>
            <ul className="mt-3 space-y-3">
              {book.reviews.map((review) => (
                <li key={review.author}>
                  <span aria-label={`${review.rating} de 5 estrellas`} className="mr-2 text-warning">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </span>
                  <span>{review.author} — “{review.text}”</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" severity="muted" size="sm" className="mt-4" disabled>
              Escribir reseña
            </Button>
          </div>
        )}
      </section>
    </article>
  )
}
