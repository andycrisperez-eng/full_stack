import { Link as RouterLink } from 'react-router-dom'
import { formatPrice } from '../utils/format.js'
import { BookCover } from './BookCover.jsx'

function Tag({ children }) {
  return <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase">{children}</span>
}

/**
 * Tarjeta del catálogo. Toda la tarjeta lleva al detalle del libro.
 * Sin botón de carrito: solo se añade al carrito desde /book/:id.
 */
export function BookCard({ book }) {
  const soldOut = book.stock === 0

  return (
    <RouterLink to={`/book/${book.id}`} className="group block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4">
      <BookCover book={book} className="border border-border transition-opacity group-hover:opacity-85" />
      <div className="mt-1.5">
        <h3 className="truncate text-lg leading-tight font-bold group-hover:underline" title={book.title}>
          {book.title}
        </h3>
        <div className="flex items-baseline justify-between gap-2 text-sm">
          <span className="truncate">{book.author}</span>
          <span className="shrink-0">{formatPrice(book.price)}</span>
        </div>
        <div className="mt-1">
          <Tag>{soldOut ? 'Agotado' : book.format === 'digital' ? 'Digital' : 'Físico'}</Tag>
        </div>
      </div>
    </RouterLink>
  )
}
