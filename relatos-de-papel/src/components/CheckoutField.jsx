import { useId } from 'react'

/**
 * Etiqueta en negrita sobre un campo con forma de píldora.
 * Los demás props (name, type, required, placeholder...) pasan al <input>.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {boolean} [props.wide=false] Ocupa las dos columnas del formulario.
 */
export function CheckoutField({ label, wide = false, ...inputProps }) {
  const id = useId()

  return (
    <div className={wide ? 'checkout-field checkout-field--wide' : 'checkout-field'}>
      <label htmlFor={id}>{label}</label>
      <input id={id} {...inputProps} className="checkout-input" />
    </div>
  )
}
