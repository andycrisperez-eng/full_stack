import { Outlet } from 'react-router-dom'
import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'

/** Cabecera + contenido de la ruta + pie. */
export function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
