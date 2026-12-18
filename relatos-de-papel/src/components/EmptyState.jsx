import { BookOpen, SearchX } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../libs/ui'

/** Búsqueda sin resultados (P2b). "Ver catálogo" quita la búsqueda. */
export function EmptyState({ query }) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
      <SearchX aria-hidden="true" strokeWidth={2.5} className="size-40 sm:size-64" />
      <p className="font-bold">Lo sentimos, no encontramos ningún resultado para "{query}"</p>
      <Button
        variant="outline"
        severity="contrast"
        rounded
        icon={BookOpen}
        iconPosition="right"
        onClick={() => navigate('/home')}
        className="border-2! border-foreground! italic"
      >
        Ver catálogo
      </Button>
    </div>
  )
}
