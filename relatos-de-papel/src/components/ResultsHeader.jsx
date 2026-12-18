import { SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { SORT_OPTIONS } from '../hooks/useBookSearch.js'
import { Button } from '../libs/ui'

/** Título "Resultados para…", contador y controles de orden y filtros (P2 y P2b). */
export function ResultsHeader({ query, count, sortId, filtersOpen, onToggleFilters, showControls, onOpenClasificar }) {
  const [, setSearchParams] = useSearchParams()

  function changeSort(event) {
    const value = event.target.value
    if (value === 'mas-opciones') {
      onOpenClasificar()
      return
    }
    setSearchParams((params) => {
      if (value === 'relevancia') params.delete('orden')
      else params.set('orden', value)
      return params
    })
  }

  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold">Resultados para "{query}"</h1>
        <p role="status" className="mt-1">
          {count} {count === 1 ? 'resultado' : 'resultados'}
          {count === 0 && <> para “{query}”</>}
        </p>
      </div>

      {showControls && (
        <div className="flex items-center gap-3">
          <label className="relative">
            <span className="sr-only">Clasificar</span>
            <select
              value={sortId}
              onChange={changeSort}
              className="h-8 cursor-pointer appearance-none rounded-full border-2! border-foreground! bg-surface px-4 text-sm font-bold"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.id === 'relevancia' ? 'Clasificar' : option.label}
                </option>
              ))}
              <option value="popularidad">Popularidad</option>
              <option value="recientes">Más recientes</option>
              <option value="mas-opciones">Más opciones…</option>
            </select>
          </label>
          <Button
            size="sm"
            rounded
            severity="contrast"
            variant={filtersOpen ? 'filled' : 'outline'}
            icon={SlidersHorizontal}
            aria-expanded={filtersOpen}
            aria-controls="results-filters"
            onClick={onToggleFilters}
            className="border-2! border-foreground! font-bold"
          >
            Filtros
          </Button>
        </div>
      )}
    </div>
  )
}
