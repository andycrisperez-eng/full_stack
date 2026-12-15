import { cx } from '../../../utils/cx.js'

/** Color del texto y del subrayado por severidad. */
const SEVERITIES = {
  primary: 'text-primary decoration-primary/40 hover:text-primary/80 hover:decoration-primary/70',
  neutral: 'text-muted-foreground decoration-muted-foreground/40 hover:text-foreground hover:decoration-foreground/60',
  info: 'text-info decoration-info/40 hover:text-info/80',
  success: 'text-success decoration-success/40 hover:text-success/80',
  warning: 'text-warning decoration-warning/40 hover:text-warning/80',
  danger: 'text-danger decoration-danger/40 hover:text-danger/80',
}

/**
 * Enlace con colores por severidad.
 *
 * Con target="_blank" añade rel="noopener noreferrer" para que la página abierta
 * no pueda controlar la pestaña de origen.
 * Los demás props (href, onClick, aria-*...) pasan al elemento que se renderiza.
 *
 * @example
 * import { Link } from '../libs/ui'
 *
 * <Link href="/libros">Ver catálogo</Link>
 * <Link href="https://www.unir.net" target="_blank" severity="neutral">UNIR</Link>
 *
 * // Cuando el proyecto tenga react-router, se puede usar su Link por debajo:
 * <Link as={RouterLink} to="/libros/123">Detalle</Link>
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 * @param {'primary' | 'neutral' | 'info' | 'success' | 'warning' | 'danger'} [props.severity='primary']
 * @param {import('react').ElementType} [props.as='a'] Elemento o componente que se renderiza.
 * @param {'_blank' | '_self' | '_parent' | '_top'} [props.target]
 * @param {string} [props.rel]
 * @param {string} [props.className] Clases extra para el enlace.
 */
export function Link({ children, severity = 'primary', as: Component = 'a', target, rel, className, ...props }) {
  const resolvedRel = target === '_blank' ? cx(rel, 'noopener noreferrer') : rel

  return (
    <Component
      {...props}
      target={target}
      rel={resolvedRel || undefined}
      className={cx(
        'cursor-pointer font-medium underline underline-offset-4',
        'transition-colors duration-200 motion-reduce:transition-none',
        SEVERITIES[severity],
        className,
      )}
    >
      {children}
    </Component>
  )
}
