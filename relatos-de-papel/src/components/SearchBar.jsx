import { Search } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'

/**
 * Buscador de la cabecera. Al enviarlo lleva a /home?q=<texto>.
 * Filtra solo por título (requisito de la actividad).
 */
export function SearchBar({ className = '' }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const currentQuery = searchParams.get('q') ?? ''

  function handleSubmit(event) {
    event.preventDefault()
    const text = new FormData(event.currentTarget).get('q').toString().trim()
    navigate(text ? `/home?${new URLSearchParams({ q: text })}` : '/home')
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
      <label htmlFor="search-input" className="sr-only">
        Buscar libros por título
      </label>
      {/* key: al cambiar la búsqueda desde fuera (p. ej. "Ver catálogo"), el campo se reinicia con el nuevo valor */}
      <input
        key={currentQuery}
        id="search-input"
        name="q"
        type="search"
        defaultValue={currentQuery}
        placeholder="Buscar por título…"
        autoComplete="off"
        className="h-10 w-full rounded-full border-2 border-muted-foreground/60 bg-surface pr-11 pl-5 text-sm outline-none placeholder:text-muted-foreground placeholder:italic focus:border-foreground"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <Search size={18} aria-hidden="true" />
      </button>
    </form>
  )
}
