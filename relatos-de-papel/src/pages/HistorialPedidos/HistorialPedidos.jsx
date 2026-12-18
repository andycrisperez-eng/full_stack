
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Package, ChevronDown, ChevronUp } from 'lucide-react'
import './HistorialPedidos.css'

const formatoMoneda = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
})

function HistorialPedidos({
    pedidos = [],
    emailUsuario
}) {

    const navigate = useNavigate()

    const [pedidoSeleccionado, setPedidoSeleccionado] =
        useState(null)

    // Recuperar únicamente los pedidos del usuario autenticado
    const pedidosUsuario = pedidos.filter(pedido =>
        emailUsuario &&
        pedido.userEmail?.toLowerCase() ===
        emailUsuario.toLowerCase()
    )

    // Ordenar desde el pedido más reciente
    const pedidosOrdenados = [...pedidosUsuario].sort(
        (a, b) => Date.parse(b.date) - Date.parse(a.date)
    )

    function verDetalle(id) {

        setPedidoSeleccionado(anterior =>
            anterior === id ? null : id
        )
    }

    function volverAlInicio() {
        navigate('/home')
    }

    return (
        <section className="historial-pedidos">

            <h1>Mis pedidos</h1>

            <p className="historial-descripcion">
                Consulta el historial y los detalles
                de tus compras.
            </p>

            {!emailUsuario ? (

                <div className="historial-vacio">
                    <p>Debes iniciar sesión para consultar tus pedidos.</p>
                </div>

            ) : pedidosOrdenados.length === 0 ? (

                <div className="historial-vacio">

                    <Package size={65} aria-hidden="true" />

                    <h2>No tienes pedidos registrados</h2>

                    <p>
                        Tus compras aparecerán aquí
                        cuando realices un pedido.
                    </p>

                </div>

            ) : (

                <div className="historial-tabla-contenedor">

                    <table className="historial-tabla">

                        <thead>
                            <tr>
                                <th scope="col">Pedido</th>
                                <th scope="col">Fecha</th>
                                <th scope="col">Productos</th>
                                <th scope="col">Total</th>
                                <th scope="col">Estado</th>
                                <th scope="col">Acciones</th>
                            </tr>
                        </thead>

                        <tbody>

                            {pedidosOrdenados.map(pedido => (

                                <tr key={pedido.id}>

                                    <td>{pedido.id}</td>

                                    <td>{pedido.date}</td>

                                    <td>

                                        {pedido.items?.length ? (

                                            <ul>
                                                {pedido.items.map(producto => (
                                                    <li key={producto.id}>
                                                        {producto.title}
                                                        {' × '}
                                                        {producto.quantity}
                                                    </li>
                                                ))}
                                            </ul>

                                        ) : (

                                            'No registrado'

                                        )}

                                    </td>

                                    <td>
                                        {formatoMoneda.format(pedido.total)}
                                    </td>

                                    <td>

                                        <span className="historial-estado">
                                            {pedido.status}
                                        </span>

                                    </td>

                                    <td>

                                        <button
                                            type="button"
                                            className="historial-boton-detalle"
                                            onClick={() => verDetalle(pedido.id)}
                                            aria-expanded={
                                                pedidoSeleccionado === pedido.id
                                            }
                                            aria-controls="historial-detalle"
                                        >

                                            {pedidoSeleccionado === pedido.id
                                                ? 'Ocultar detalle'
                                                : 'Ver detalle'}

                                            {pedidoSeleccionado === pedido.id
                                                ? <ChevronUp size={16} />
                                                : <ChevronDown size={16} />}

                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

            {/* DETALLE DEL PEDIDO SELECCIONADO */}

            <div id="historial-detalle">

                {pedidosOrdenados
                    .filter(pedido => pedido.id === pedidoSeleccionado)
                    .map(pedido => (

                        <article
                            key={pedido.id}
                            className="historial-detalle"
                        >

                            <h2>Detalle del pedido {pedido.id}</h2>

                            <p>Fecha: {pedido.date}</p>

                            <p>Estado: {pedido.status}</p>

                            <p>Correo: {pedido.userEmail}</p>

                            <p>
                                Total: {formatoMoneda.format(pedido.total)}
                            </p>

                            <h3>Productos</h3>

                            {pedido.items?.length ? (

                                pedido.items.map(producto => (

                                    <div
                                        key={producto.id}
                                        className="historial-producto"
                                    >

                                        {producto.cover && (
                                            <img
                                                src={producto.cover}
                                                alt={producto.title}
                                            />
                                        )}

                                        <div>

                                            <strong>{producto.title}</strong>

                                            <p>Cantidad: {producto.quantity}</p>

                                            <p>
                                                Precio unitario: {
                                                    formatoMoneda.format(
                                                        producto.price
                                                    )
                                                }
                                            </p>

                                        </div>

                                    </div>

                                ))

                            ) : (

                                <p>
                                    No se dispone del detalle de los productos
                                    de este pedido.
                                </p>

                            )}

                        </article>

                    ))}

            </div>

            <button
                type="button"
                className="historial-boton-inicio"
                onClick={volverAlInicio}
            >
                Volver al inicio
            </button>

        </section>
    )
}

export default HistorialPedidos
