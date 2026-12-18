import { useState } from 'react'
import { BookList } from '../components/BookList.jsx'
import { EmptyState } from '../components/EmptyState.jsx'
import { GenreFilter } from '../components/GenreFilter.jsx'
import { Hero } from '../components/Hero.jsx'
import { ResultsHeader } from '../components/ResultsHeader.jsx'
import { useBookSearch } from '../hooks/useBookSearch.js'

const CATALOG_ID = 'catalogo'

/**
 * Página principal. Según la URL muestra uno de los tres estados del wireframe:
 * - P1 · Inicio            /home
 * - P2 · Resultados        /home?q=novela
 * - P2b · Sin resultados   /home?q=libros manga
 */
export function Home() {
  const { books, query, genreId, sortId, loading } = useBookSearch()
  const [filtersOpen, setFiltersOpen] = useState(Boolean(genreId))

  if (!query) {
    return (
      <>
        <Hero catalogId={CATALOG_ID} />
        <section id={CATALOG_ID} aria-labelledby="catalog-title" className="mx-auto w-full max-w-7xl scroll-mt-4 px-4 py-6 sm:px-7">
          <div className="mb-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <h2 id="catalog-title" className="text-3xl font-bold">
              Explora por género
            </h2>
            <GenreFilter activeId={genreId} />
          </div>
          <BookList books={books} loading={loading} />
          {!loading && books.length === 0 && <p className="py-10 text-center">No hay libros en esta categoría.</p>}
        </section>
      </>
    )
  }

  const noResults = !loading && books.length === 0 && !genreId

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-4 sm:px-7">
      <ResultsHeader
        query={query}
        count={loading ? 0 : books.length}
        sortId={sortId}
        filtersOpen={filtersOpen}
        onToggleFilters={() => setFiltersOpen((open) => !open)}
        showControls={!noResults}
      />

      {filtersOpen && !noResults && (
        <div id="results-filters">
          <GenreFilter activeId={genreId} />
        </div>
      )}

      {noResults ? (
        <EmptyState query={query} />
      ) : (
        <>
          <BookList books={books} loading={loading} />
          {!loading && books.length === 0 && <p className="py-10 text-center">Ningún resultado en este género.</p>}
        </>
      )}
    </section>
  )
}
