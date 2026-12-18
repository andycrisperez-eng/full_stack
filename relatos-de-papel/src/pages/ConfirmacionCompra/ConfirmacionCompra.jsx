
import { Check, CircleChevronRight } from 'lucide-react'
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

    if (!pedido) {
        return (
            <section className="confirmacion-compra">

                <h1>No hay ningún pedido confirmado</h1>

                <button
                    type="button"
                    className="confirmacion-boton"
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

            <div
                className="confirmacion-pasos"
                aria-label="Pasos del proceso de compra"
            >

                <div className="confirmacion-paso">
                    <span className="confirmacion-circulo" />
                    <span>1. Envío</span>
                </div>

                <span className="confirmacion-linea" />

                <div className="confirmacion-paso">
                    <span className="confirmacion-circulo" />
                    <span>2. Pago</span>
                </div>

                <span className="confirmacion-linea" />

                <div
                    className="confirmacion-paso activo"
                    aria-current="step"
                >
                    <span className="confirmacion-circulo" />
                    <span>3. Confirmación</span>
                </div>

            </div>

            {/* TITULO PRINCIPAL */}

            <h1>
                ¡Tu compra ha sido procesada con éxito!
            </h1>

            {/* ICONO DE CONFIRMACION */}

            <div className="confirmacion-icono">

                <Check
                    strokeWidth={4}
                    aria-hidden="true"
                />

            </div>

            {/* AGRADECIMIENTO */}

            <h2>¡Gracias por tu compra!</h2>

            <p className="confirmacion-numero">
                Pedido n.º {pedido.id}
            </p>

            {/* CORREO DEL USUARIO */}

            <p className="confirmacion-correo">
                Correo asociado al pedido: {pedido.userEmail}
            </p>

            {/* INFORMACION DE LOS PRODUCTOS */}

            <div className="confirmacion-resumen">

                {pedido.items.map(producto => (

                    <article
                        key={`${producto.id}-${producto.format}`}
                        className="confirmacion-producto"
                    >

                        <h3>

                            {producto.title}

                            {' ('}

                            {producto.format === 'digital'
                                ? 'Digital'
                                : 'Físico'}

                            {')'}

                        </h3>

                        <p>
                            Cantidad: {producto.quantity}
                        </p>

                        <p>
                            Importe: {
                                formatoMoneda.format(
                                    producto.price *
                                    producto.quantity
                                )
                            }
                        </p>

                    </article>

                ))}

                <div className="confirmacion-total">

                    <strong>Total:</strong>

                    <strong>
                        {formatoMoneda.format(pedido.total)}
                    </strong>

                </div>

                <div className="confirmacion-ver-orden">

                    <button
                        type="button"
                        className="confirmacion-boton"
                        onClick={() => onVerOrden(pedido.id)}
                    >
                        Ver orden
                    </button>

                </div>

            </div>

            {/* VOLVER AL CATALOGO */}

            <div className="confirmacion-acciones">

                <button
                    type="button"
                    className="confirmacion-boton confirmacion-boton-inicio"
                    onClick={onVolverInicio}
                >

                    Volver al inicio

                    <CircleChevronRight
                        size={22}
                        aria-hidden="true"
                    />

                </button>

            </div>

        </section>
    )
}

export default ConfirmacionCompra
