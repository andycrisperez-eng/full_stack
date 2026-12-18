import { ShoppingCart } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import { formatPrice } from '../utils/format.js'
import { SearchBar } from './SearchBar.jsx'

export function Header() {
  // TODO (P3): leer el número de artículos y el total de CartContext y abrir el carrito al pulsar.
  const cartCount = 0
  const cartTotal = 0

  return (
    <header className="bg-muted font-sans text-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-4 sm:px-7">
        <RouterLink to="/home" className="text-3xl font-medium tracking-tight whitespace-nowrap italic sm:text-4xl">
          Relatos de Papel
        </RouterLink>

        <SearchBar className="order-last w-full md:order-none md:w-auto md:max-w-md md:flex-1" />

        <nav aria-label="Cuenta y carrito" className="ml-auto flex items-center gap-6 text-sm">
          <RouterLink to="/profile" className="font-bold uppercase underline underline-offset-4 hover:text-muted-foreground">
            Mi cuenta
          </RouterLink>
          <span className="flex items-center gap-2 italic">
            <ShoppingCart size={22} aria-hidden="true" />
            <span className="underline underline-offset-4">
              {cartCount} {cartCount === 1 ? 'artículo' : 'artículos'} - {formatPrice(cartTotal)}
            </span>
          </span>
        </nav>
      </div>
    </header>
  )
}

// Las páginas de acceso (Login, Register, ForgotPassword) lo importan por defecto
export default Header
