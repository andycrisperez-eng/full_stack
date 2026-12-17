import { Link as RouterLink, useParams } from 'react-router-dom'
import { BOOKS } from '../data/books.js'

/** PROVISIONAL: lo sustituye P3 (detalle del libro + "Añadir al carrito"). */
export function BookDetail() {
  const { id } = useParams()
  const book = BOOKS.find((b) => b.id === id)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-7">
      <RouterLink to="/home" className="underline underline-offset-4">
        ← Volver al catálogo
      </RouterLink>
      <h1 className="mt-4 text-3xl font-bold">{book ? book.title : 'Libro no encontrado'}</h1>
      {book && <p className="mt-2">{book.author}</p>}
    </div>
  )
}
