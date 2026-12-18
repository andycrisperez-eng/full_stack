import chevronRightCircle from '../assets/icons/chevron-right-circle-filled.svg'
import circleCheck from '../assets/icons/circle-check-fill.svg'

const ICONS = {
  next: chevronRightCircle,
  check: circleCheck,
}

/**
 * Botón gris con borde del proceso de compra ("Continuar al pago", "Aplicar cupón"...).
 * Los demás props (onClick, form...) pasan al <button>.
 *
 * @param {object} props
 * @param {'next' | 'check' | null} [props.icon='next'] Flecha en círculo, check o sin icono.
 * @param {'button' | 'submit'} [props.type='button']
 */
export function CheckoutButton({ children, icon = 'next', type = 'button', ...props }) {
  return (
    <button {...props} type={type} className={icon ? 'checkout-button' : 'checkout-button checkout-button--text'}>
      {children}
      {icon && <img src={ICONS[icon]} alt="" aria-hidden="true" />}
    </button>
  )
}
