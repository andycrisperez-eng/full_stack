const STEPS = ['Envío', 'Pago', 'Confirmación']

/**
 * Indicador "● 1. Envío ─── ○ 2. Pago ─── ○ 3. Confirmación".
 *
 * @param {object} props
 * @param {1 | 2 | 3} props.current Paso en el que está el usuario.
 */
export function CheckoutSteps({ current }) {
  return (
    <ol aria-label="Pasos de compra" className="checkout-steps">
      {STEPS.map((label, index) => {
        const step = index + 1

        return (
          <li key={label} aria-current={step === current ? 'step' : undefined}>
            {index > 0 && <span aria-hidden="true" className="checkout-step-line" />}
            <span className="checkout-step-label">
              <span aria-hidden="true" className="checkout-dot" />
              {step}. {label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
