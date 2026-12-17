import { useSearchParams } from 'react-router-dom'
import { GENRES } from '../data/genres.js'
import { Button } from '../libs/ui'

/** Botones de género. Pulsar el activo lo desactiva. Mantiene la búsqueda actual. */
export function GenreFilter({ activeId }) {
  const [, setSearchParams] = useSearchParams()

  function toggle(id) {
    setSearchParams((params) => {
      if (id === activeId) params.delete('genero')
      else params.set('genero', id)
      return params
    })
  }

  return (
    <ul aria-label="Géneros" className="flex flex-wrap gap-3">
      {GENRES.map((genre) => {
        const active = genre.id === activeId
        return (
          <li key={genre.id}>
            <Button
              size="sm"
              rounded
              severity="contrast"
              variant={active ? 'filled' : 'outline'}
              aria-pressed={active}
              onClick={() => toggle(genre.id)}
              className="border-2! border-foreground! font-bold"
            >
              {genre.label}
            </Button>
          </li>
        )
      })}
    </ul>
  )
}
