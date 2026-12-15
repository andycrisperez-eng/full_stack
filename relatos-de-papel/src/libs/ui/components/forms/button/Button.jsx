import { LoaderCircle } from 'lucide-react'
import { cx } from '../../../utils/cx.js'

/** Alto, padding, texto, separación e icono para cada tamaño. */
const SIZES = {
  xs: { height: 'h-7', compactHeight: 'h-5', px: 'px-2.5', compactPx: 'px-1', text: 'text-xs', gap: 'gap-1', icon: 14, badge: 'h-4 min-w-4 px-1 text-[10px]' },
  sm: { height: 'h-8', compactHeight: 'h-6', px: 'px-3', compactPx: 'px-1', text: 'text-xs', gap: 'gap-1.5', icon: 16, badge: 'h-4 min-w-4 px-1 text-[10px]' },
  md: { height: 'h-10', compactHeight: 'h-7', px: 'px-4', compactPx: 'px-1.5', text: 'text-sm', gap: 'gap-1.5', icon: 18, badge: 'h-5 min-w-5 px-1.5 text-[11px]' },
  lg: { height: 'h-12', compactHeight: 'h-8', px: 'px-5', compactPx: 'px-1.5', text: 'text-base', gap: 'gap-2', icon: 20, badge: 'h-5 min-w-5 px-1.5 text-xs' },
}

/**
 * Colores por severidad y variante: [base, hover/active].
 * Las clases van escritas completas para que Tailwind las detecte al compilar.
 */
const COLORS = {
  primary: {
    filled: ['bg-primary text-primary-contrast focus-visible:ring-primary/50', 'hover:bg-primary/85 active:bg-primary/75'],
    outline: ['border border-primary text-primary focus-visible:ring-primary/50', 'hover:bg-primary/10 active:bg-primary/20'],
    clean: ['text-primary focus-visible:ring-primary/50', 'hover:bg-primary/10 active:bg-primary/20'],
  },
  contrast: {
    filled: ['bg-foreground text-surface focus-visible:ring-foreground/30', 'hover:bg-foreground/85 active:bg-foreground/75'],
    outline: ['border border-foreground/30 text-foreground focus-visible:ring-foreground/30', 'hover:bg-foreground/10 active:bg-foreground/20'],
    clean: ['text-foreground focus-visible:ring-foreground/30', 'hover:bg-foreground/10 active:bg-foreground/20'],
  },
  muted: {
    filled: ['bg-muted text-foreground focus-visible:ring-foreground/30', 'hover:bg-foreground/10 active:bg-foreground/15'],
    outline: ['border border-border text-muted-foreground focus-visible:ring-foreground/30', 'hover:bg-foreground/5 hover:text-foreground active:bg-foreground/10'],
    clean: ['text-muted-foreground focus-visible:ring-foreground/30', 'hover:bg-foreground/5 hover:text-foreground active:bg-foreground/10'],
  },
  success: {
    filled: ['bg-success text-white focus-visible:ring-success/50', 'hover:bg-success/85 active:bg-success/75'],
    outline: ['border border-success text-success focus-visible:ring-success/50', 'hover:bg-success/10 active:bg-success/20'],
    clean: ['text-success focus-visible:ring-success/50', 'hover:bg-success/10 active:bg-success/20'],
  },
  warning: {
    filled: ['bg-warning text-white focus-visible:ring-warning/50', 'hover:bg-warning/85 active:bg-warning/75'],
    outline: ['border border-warning text-warning focus-visible:ring-warning/50', 'hover:bg-warning/10 active:bg-warning/20'],
    clean: ['text-warning focus-visible:ring-warning/50', 'hover:bg-warning/10 active:bg-warning/20'],
  },
  danger: {
    filled: ['bg-danger text-white focus-visible:ring-danger/50', 'hover:bg-danger/85 active:bg-danger/75'],
    outline: ['border border-danger text-danger focus-visible:ring-danger/50', 'hover:bg-danger/10 active:bg-danger/20'],
    clean: ['text-danger focus-visible:ring-danger/50', 'hover:bg-danger/10 active:bg-danger/20'],
  },
}

const BADGE_COLORS = {
  primary: 'bg-primary text-primary-contrast',
  contrast: 'bg-foreground text-surface',
  success: 'bg-success text-white',
  warning: 'bg-warning text-white',
  danger: 'bg-danger text-white',
}

/**
 * Botón de la aplicación con severidad, variante, tamaño, icono, estado de carga y badge.
 *
 * Los demás props (onClick, aria-label, aria-expanded, form...) pasan al <button> nativo.
 * Un botón solo con icono necesita aria-label para que los lectores de pantalla lo anuncien.
 *
 * @example
 * import { ShoppingCart } from 'lucide-react'
 * import { Button } from '../libs/ui'
 *
 * <Button icon={ShoppingCart} onClick={addToCart}>Añadir al carrito</Button>
 * <Button variant="outline" severity="muted" size="sm">Cancelar</Button>
 * <Button icon={ShoppingCart} badge={3} aria-label="Carrito, 3 libros" />
 * <Button loading fluid>Pagar</Button>
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] Texto del botón. Omítelo en botones solo con icono.
 * @param {import('react').ElementType} [props.icon] Componente de icono de lucide-react.
 * @param {'left' | 'right'} [props.iconPosition='left']
 * @param {'primary' | 'contrast' | 'muted' | 'success' | 'warning' | 'danger'} [props.severity='primary']
 * @param {'filled' | 'outline' | 'clean'} [props.variant='filled']
 * @param {'xs' | 'sm' | 'md' | 'lg'} [props.size='md']
 * @param {'button' | 'submit' | 'reset'} [props.type='button']
 * @param {boolean} [props.rounded=false] Bordes en forma de píldora.
 * @param {boolean} [props.compact=false] Menos alto y menos padding horizontal.
 * @param {boolean} [props.fluid=false] Ocupa todo el ancho del contenedor.
 * @param {boolean} [props.loading=false] Muestra un spinner en el lugar del icono y bloquea los clics.
 * @param {boolean} [props.disabled=false]
 * @param {string | number} [props.badge] Contador o texto corto sobre el botón.
 * @param {boolean} [props.badgeDot=false] Muestra el badge como un punto sin texto.
 * @param {'primary' | 'contrast' | 'success' | 'warning' | 'danger'} [props.badgeSeverity='danger']
 * @param {string} [props.className] Clases extra para el <button>.
 */
export function Button({
  children,
  icon: Icon,
  iconPosition = 'left',
  severity = 'primary',
  variant = 'filled',
  size = 'md',
  type = 'button',
  rounded = false,
  compact = false,
  fluid = false,
  loading = false,
  disabled = false,
  badge,
  badgeDot = false,
  badgeSeverity = 'danger',
  className,
  onClick,
  ...props
}) {
  const sizing = SIZES[size]
  const [colors, interaction] = COLORS[severity][variant]
  const hasLabel = children != null && children !== false && children !== ''
  const iconOnly = !hasLabel && Boolean(Icon)
  const inactive = disabled || loading
  const hasBadge = badgeDot || (badge != null && String(badge).trim() !== '')

  function handleClick(event) {
    if (inactive) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  const iconNode = loading ? (
    <LoaderCircle aria-hidden="true" size={sizing.icon} className="shrink-0 animate-spin motion-reduce:animate-none" />
  ) : (
    Icon && <Icon aria-hidden="true" size={sizing.icon} className="shrink-0" />
  )

  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      aria-disabled={inactive || undefined}
      aria-busy={loading || undefined}
      onClick={handleClick}
      className={cx(
        'relative inline-flex items-center justify-center font-medium whitespace-nowrap select-none',
        'transition-colors duration-150 motion-reduce:transition-none',
        'outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
        sizing.text,
        sizing.gap,
        compact ? sizing.compactHeight : sizing.height,
        iconOnly ? 'aspect-square px-0' : compact ? sizing.compactPx : sizing.px,
        rounded ? 'rounded-full' : 'rounded-lg',
        colors,
        inactive ? 'cursor-not-allowed opacity-50' : cx('cursor-pointer', interaction),
        fluid && 'w-full',
        className,
      )}
    >
      {iconPosition === 'left' && iconNode}
      {hasLabel && <span className="min-w-0 truncate">{children}</span>}
      {iconPosition === 'right' && iconNode}
      {hasBadge && (
        <span
          aria-hidden={badgeDot || undefined}
          className={cx(
            'inline-flex shrink-0 items-center justify-center rounded-full font-semibold leading-none',
            BADGE_COLORS[badgeSeverity],
            badgeDot ? 'size-2.5' : sizing.badge,
            iconOnly && 'absolute -top-1 -right-1 ring-2 ring-surface',
          )}
        >
          {!badgeDot && badge}
        </span>
      )}
    </button>
  )
}
