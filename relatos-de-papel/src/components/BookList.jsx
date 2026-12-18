import { BookCard } from './BookCard.jsx'

const GRID = 'grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5'

/** Cuadrícula de libros. Con `loading` muestra tarjetas de carga. */
export function BookList({ books, loading = false }) {
  if (loading) {
    return (
      <div role="status" className={GRID}>
        <span className="sr-only">Cargando libros…</span>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
            <div className="aspect-[2/3] bg-muted" />
            <div className="mt-2 h-4 w-3/4 rounded bg-muted" />
            <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <ul className={GRID}>
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  )
}
