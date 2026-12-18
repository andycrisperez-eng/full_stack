
import { useState } from 'react'
import { BookList } from '../components/BookList.jsx'
import { EmptyState } from '../components/EmptyState.jsx'
import { GenreFilter } from '../components/GenreFilter.jsx'
import { Hero } from '../components/Hero.jsx'
import { ResultsHeader } from '../components/ResultsHeader.jsx'
import { useBookSearch } from '../hooks/useBookSearch.js'
import { useCatalogo } from '../hooks/useCatalogo.js'
import DrawerFiltros from '../components/catalogo/DrawerFiltros.jsx'
import { useSearchParams } from 'react-router-dom'
import DrawerClasificar from '../components/catalogo/DrawerClasificar.jsx'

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

  // Estados de nuestros paneles
  const [panelFiltrosAbierto, setPanelFiltrosAbierto] = useState(false)

  const [panelClasificarAbierto, setPanelClasificarAbierto] = useState(false)

  // Obtener el criterio de clasificación desde la URL
  const [searchParams, setSearchParams] = useSearchParams()

  const ordenURL = searchParams.get('orden') || 'relevancia'

  const equivalenciasOrden = {
    'precio-asc': 'precioAscendente',
    'precio-desc': 'precioDescendente'
  }

  const ordenCatalogo = equivalenciasOrden[ordenURL] || ordenURL

  // Actualizar el criterio de clasificación
  function cambiarOrdenCatalogo(nuevoOrden) {

    const equivalencias = {
      precioAscendente: 'precio-asc',
      precioDescendente: 'precio-desc'
    }

    setSearchParams(params => {
      params.set('orden', equivalencias[nuevoOrden] || nuevoOrden)
      return params
    })
  }

  // Nuestro custom hook
  const {
    filtros,
    actualizarFiltro,
    limpiarFiltros,
    librosOrdenados
  } = useCatalogo(books, ordenCatalogo)

  // P1 - Página principal
  if (!query) {
    return (
      <>
        <Hero catalogId={CATALOG_ID} />

        <section
          id={CATALOG_ID}
          aria-labelledby="catalog-title"
          className="mx-auto w-full max-w-7xl scroll-mt-4 px-4 py-6 sm:px-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-x-8 gap-y-3">

            <h2 id="catalog-title" className="text-3xl font-bold">
              Explora por género
            </h2>

            <GenreFilter activeId={genreId} />

          </div>

          <BookList books={books} loading={loading} />

          {!loading && books.length === 0 && (
            <p className="py-10 text-center">
              No hay libros en esta categoría.
            </p>
          )}

        </section>
      </>
    )
  }

  const noResults = !loading && books.length === 0 && !genreId

  // P2 y P2b - Resultados de búsqueda
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-4 sm:px-7">

      <ResultsHeader
        query={query}
        count={loading ? 0 : librosOrdenados.length}
        sortId={
          ['popularidad', 'recientes'].includes(ordenURL)
            ? ordenURL
            : sortId
        }
        onOpenClasificar={() => setPanelClasificarAbierto(true)}
        filtersOpen={filtersOpen}
        onToggleFilters={() => {
          setPanelFiltrosAbierto(!filtersOpen)
          setFiltersOpen((open) => !open)
        }}
        showControls={!noResults}
      />

      {/* Nuestro panel de clasificación */}

      {panelClasificarAbierto && !noResults && (
        <DrawerClasificar
          orden={ordenCatalogo}
          setOrden={cambiarOrdenCatalogo}
          cerrar={() => setPanelClasificarAbierto(false)}
        />
      )}

      {/* Filtro por género y nuestro panel de filtros */}

      {filtersOpen && !noResults && (
        <div id="results-filters">

          <GenreFilter activeId={genreId} />

          {panelFiltrosAbierto && (
            <DrawerFiltros
              filtros={filtros}
              actualizarFiltro={actualizarFiltro}
              limpiarFiltros={limpiarFiltros}
              cerrar={() => {
                setPanelFiltrosAbierto(false)
                setFiltersOpen(false)
              }}
            />
          )}

        </div>
      )}

      {noResults ? (
        <EmptyState query={query} />
      ) : (
        <>
          <BookList
            books={librosOrdenados}
            loading={loading}
          />

          {!loading && books.length === 0 && (
            <p className="py-10 text-center">
              Ningún resultado en este género.
            </p>
          )}

          {!loading && books.length > 0 && librosOrdenados.length === 0 && (
            <p className="py-10 text-center">
              Ningún libro coincide con los filtros seleccionados.
            </p>
          )}

        </>
      )}

    </section>
  )
}
