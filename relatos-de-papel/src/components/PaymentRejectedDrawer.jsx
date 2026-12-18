import { CircleX, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { CheckoutButton } from './CheckoutButton.jsx'

/**
 * OV – Pago rechazado: panel lateral sobre P7 cuando el banco rechaza la tarjeta.
 *
 * Usa <dialog> nativo: bloquea la página de detrás, mantiene el foco dentro
 * y se cierra con Escape o pulsando fuera del panel.
 *
 * @param {object} props
 * @param {boolean} props.open
 * @param {() => void} props.onClose Se cierra (X, Escape, fondo o cualquier botón).
 * @param {() => void} props.onRetry "Reintentar pago".
 * @param {() => void} props.onChangeMethod "Cambiar método de pago".
 * @param {() => void} props.onCancel "Cancelar compra".
 */
export function PaymentRejectedDrawer({ open, onClose, onRetry, onChangeMethod, onCancel }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Cierra primero el panel para que la página vuelva a poder recibir el foco
  function closeAnd(action) {
    dialogRef.current.close()
    action?.()
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) closeAnd()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="payment-rejected-title"
      aria-describedby="payment-rejected-message"
      className="payment-rejected"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="payment-rejected-content">
        <div className="payment-rejected-header">
          <h2 id="payment-rejected-title">Pago rechazado</h2>
          <button type="button" aria-label="Cerrar" className="payment-rejected-close" onClick={() => closeAnd()}>
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="payment-rejected-status">
          <CircleX aria-hidden="true" className="payment-rejected-icon" />
          <p>No se pudo procesar el pago</p>
        </div>

        <p id="payment-rejected-message" className="payment-rejected-message">
          Tu banco ha rechazado la operación. Revisa los datos de la tarjeta o prueba otro método de pago.
        </p>

        <div className="payment-rejected-actions">
          <div className="payment-rejected-row">
            <CheckoutButton icon={null} onClick={() => closeAnd(onCancel)}>
              Cancelar compra
            </CheckoutButton>
            <CheckoutButton icon={null} onClick={() => closeAnd(onRetry)}>
              Reintentar pago
            </CheckoutButton>
          </div>
          <CheckoutButton icon={null} onClick={() => closeAnd(onChangeMethod)}>
            Cambiar método de pago
          </CheckoutButton>
        </div>
      </div>
    </dialog>
  )
}
