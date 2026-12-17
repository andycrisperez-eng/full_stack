import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BOOKS } from '../data/books.js'
import { GENRES } from '../data/genres.js'
import { normalizeText } from '../utils/format.js'

/** Simula una petición a un servidor. */
function loadBooks() {
  return new Promise((resolve) => setTimeout(() => resolve(BOOKS), 300))
}

const SORTERS = {
  relevancia: null,
  'precio-asc': (a, b) => a.price - b.price,
  'precio-desc': (a, b) => b.price - a.price,
  titulo: (a, b) => a.title.localeCompare(b.title, 'es'),
}

export const SORT_OPTIONS = [
  { id: 'relevancia', label: 'Relevancia' },
  { id: 'precio-asc', label: 'Precio: menor a mayor' },
  { id: 'precio-desc', label: 'Precio: mayor a menor' },
  { id: 'titulo', label: 'Título (A-Z)' },
]

/**
 * Carga el catálogo y lo filtra según la URL:
 * - `q`: texto de búsqueda. Filtra **solo por título** (sin distinguir mayúsculas ni tildes).
 * - `genero`: id de un género de GENRES.
 * - `orden`: id de SORT_OPTIONS.
 *
 * Al guardar la búsqueda en la URL, el buscador de la cabecera funciona desde cualquier página
 * y los resultados se pueden compartir o recargar.
 */
export function useBookSearch() {
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()
  const genreId = searchParams.get('genero') ?? ''
  const sortId = SORTERS[searchParams.get('orden')] !== undefined ? searchParams.get('orden') : 'relevancia'

  const [allBooks, setAllBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    loadBooks().then((books) => {
      if (active) {
        setAllBooks(books)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const books = useMemo(() => {
    const needle = normalizeText(query)
    const genre = GENRES.find((g) => g.id === genreId)
    const result = allBooks.filter(
      (book) => normalizeText(book.title).includes(needle) && (!genre || genre.matches(book)),
    )
    const sorter = SORTERS[sortId]
    return sorter ? result.toSorted(sorter) : result
  }, [allBooks, query, genreId, sortId])

  return { books, query, genreId, sortId, loading }
}
