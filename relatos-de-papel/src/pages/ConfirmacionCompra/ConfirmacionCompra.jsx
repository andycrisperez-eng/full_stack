
import { Check, CheckCircle, BookOpen } from 'lucide-react'
import './ConfirmacionCompra.css'

const formatoMoneda = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
})

function ConfirmacionCompra({
    pedido,
    onVerOrden,
    onVolverInicio
}) {

    // No mostrar una confirmación si no existe un pedido
    if (!pedido) {
        return (
            <section className="confirmacion-compra">
                <h1>No hay ningún pedido confirmado</h1>

                <button
                    type="button"
                    className="confirmacion-boton-principal"
                    onClick={onVolverInicio}
                >
                    Volver al inicio
                </button>
            </section>
        )
    }

    return (
        <section className="confirmacion-compra">

            {/* PASOS DEL PROCESO DE COMPRA */}

            <div className="confirmacion-pasos">

                {['Envío', 'Pago', 'Confirmación'].map(paso => (
                    <div
                        key={paso}
                        className="confirmacion-paso"
                    >
                        <CheckCircle
                            size={26}
                            aria-hidden="true"
                        />

                        <span>{paso}</span>
                    </div>
                ))}

            </div>

            {/* CONFIRMACION DEL PEDIDO */}

            <div className="confirmacion-icono">
                <Check
                    size={54}
                    strokeWidth={3}
                    aria-hidden="true"
                />
            </div>

            <h1>¡Gracias por tu compra!</h1>

            <p className="confirmacion-numero">
                Pedido: <strong>{pedido.id}</strong>
            </p>

            <p>
                Tu pedido se ha realizado correctamente.
            </p>

            <p>
                Correo asociado al pedido: {pedido.userEmail}
            </p>

            {/* PRODUCTOS DEL PEDIDO */}

            <div className="confirmacion-resumen">

                <h2>Resumen de tu pedido</h2>

                {pedido.items.map(producto => (

                    <article
                        key={producto.id}
                        className="confirmacion-producto"
                    >

                        {producto.cover ? (
                            <img
                                src={producto.cover}
                                alt={producto.title}
                            />
                        ) : (
                            <BookOpen
                                size={42}
                                aria-hidden="true"
                            />
                        )}

                        <div className="confirmacion-producto-info">

                            <h3>{producto.title}</h3>

                            <p>
                                Formato: {
                                    producto.format === 'digital'
                                        ? 'Digital'
                                        : 'Físico'
                                }
                            </p>

                            <p>
                                Cantidad: {producto.quantity}
                            </p>

                        </div>

                        <strong>
                            {formatoMoneda.format(
                                producto.price * producto.quantity
                            )}
                        </strong>

                    </article>

                ))}

                <div className="confirmacion-total">

                    <span>Total del pedido</span>

                    <strong>
                        {formatoMoneda.format(pedido.total)}
                    </strong>

                </div>

            </div>

            {/* ACCIONES */}

            <div className="confirmacion-acciones">

                <button
                    type="button"
                    className="confirmacion-boton-secundario"
                    onClick={() => onVerOrden(pedido.id)}
                >
                    Ver orden
                </button>

                <button
                    type="button"
                    className="confirmacion-boton-principal"
                    onClick={onVolverInicio}
                >
                    Volver al inicio
                </button>

            </div>

        </section>
    )
}

export default ConfirmacionCompra
