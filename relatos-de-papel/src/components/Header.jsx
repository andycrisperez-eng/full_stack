import { ShoppingCart } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { formatPrice } from '../utils/format.js'
import { SearchBar } from './SearchBar.jsx'

export function Header() {
  const { count: cartCount, subtotal: cartTotal, isOpen, openCart } = useCart()

  return (
    <header className="bg-muted font-sans text-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-4 sm:px-7">
        <RouterLink to="/home" className="text-3xl font-medium tracking-tight whitespace-nowrap italic sm:text-4xl">
          Relatos de Papel
        </RouterLink>

        <SearchBar className="order-last w-full md:order-0 md:w-auto md:max-w-md md:flex-1" />

        <nav aria-label="Cuenta y carrito" className="ml-auto flex items-center gap-6 text-sm">
          <RouterLink to="/profile" className="font-bold uppercase underline underline-offset-4 hover:text-muted-foreground">
            Mi cuenta
          </RouterLink>
          <button
            type="button"
            aria-label={`Abrir carrito: ${cartCount} artículos, ${formatPrice(cartTotal)}`}
            aria-expanded={isOpen}
            aria-controls="cart-drawer"
            onClick={openCart}
            className="flex items-center gap-2 italic underline-offset-4 hover:underline"
          >
            <ShoppingCart size={22} aria-hidden="true" />
            <span>
              {cartCount} {cartCount === 1 ? 'artículo' : 'artículos'} - {formatPrice(cartTotal)}
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}

// Las páginas de acceso (Login, Register, ForgotPassword) lo importan por defecto
export default Header
