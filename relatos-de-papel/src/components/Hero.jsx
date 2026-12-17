import { BookOpen } from 'lucide-react'
import { Button } from '../libs/ui'

/** Banner de novedades (solo en P1 · Inicio). */
export function Hero({ catalogId }) {
  function scrollToCatalog() {
    document.getElementById(catalogId)?.scrollIntoView()
  }

  return (
    <section aria-labelledby="hero-title" className="bg-foreground/15">
      <div className="mx-auto flex min-h-60 max-w-7xl flex-col items-start gap-2 px-4 py-6 sm:px-7">
        <h1 id="hero-title" className="text-2xl font-bold uppercase sm:text-3xl">
          Novedades de diciembre
        </h1>
        <p>Descubre los últimos lanzamientos en papel y digital</p>
        <Button
          variant="outline"
          severity="contrast"
          rounded
          icon={BookOpen}
          iconPosition="right"
          onClick={scrollToCatalog}
          className="mt-4 border-2! border-foreground! italic"
        >
          Ver catálogo
        </Button>
      </div>
    </section>
  )
}
