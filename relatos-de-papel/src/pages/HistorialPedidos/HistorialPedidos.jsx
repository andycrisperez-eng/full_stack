
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircleChevronRight } from 'lucide-react'

import {
    actualizarPedido,
    obtenerPedidos
} from '../../utils/orderStorage.js'

import './HistorialPedidos.css'

const formatoMoneda = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
})

function formatoFecha(fecha) {

    const [anio, mes, dia] = fecha.slice(0, 10).split('-')

    return `${dia}/${mes}/${anio}`
}

function fechaLocal(fecha) {

    const anio = fecha.getFullYear()

    const mes = String(
        fecha.getMonth() + 1
    ).padStart(2, '0')

    const dia = String(
        fecha.getDate()
    ).padStart(2, '0')

    return `${anio}-${mes}-${dia}`
}

function HistorialPedidos({
    pedidos = [],
    emailUsuario
}) {

    const navigate = useNavigate()

    const [pedidosActualizados, setPedidosActualizados] =
        useState(null)

    const [pedidoSeleccionado, setPedidoSeleccionado] =
        useState(null)

    const [formulario, setFormulario] = useState(null)

    const [mensaje, setMensaje] = useState('')

    const [periodo] = useState(() => {

        const hoy = new Date()
        const desde = new Date(hoy)

        desde.setDate(desde.getDate() - 29)

        return {
            desde: fechaLocal(desde),
            hasta: fechaLocal(hoy)
        }
    })

    // Pedidos originales y nuevos pedidos actualizados

    const pedidosUsuario = (
        pedidosActualizados ?? pedidos
    ).filter(pedido =>
        emailUsuario &&
        pedido.userEmail?.toLowerCase() ===
        emailUsuario.toLowerCase()
    )

    const pedidosOrdenados = [...pedidosUsuario].sort(
        (a, b) => Date.parse(b.date) - Date.parse(a.date)
    )

    const pedidosUltimoMes = pedidosOrdenados.filter(
        pedido => {

            const fecha = pedido.date.slice(0, 10)

            return fecha >= periodo.desde &&
                   fecha <= periodo.hasta
        }
    ).length

    const detalle = pedidosOrdenados.find(
        pedido => pedido.id === pedidoSeleccionado
    )

    // Acciones disponibles según el estado

    function obtenerAcciones(estado) {

        switch (estado) {

            case 'En preparación':
                return ['Rastrear', 'Cancelar']

            case 'Enviado':
                return ['Rastrear']

            case 'Entregado':
                return [
                    'Reportar problema',
                    'Escribir reseña'
                ]

            default:
                return []
        }
    }

    // Consultar el detalle de un pedido

    function verDetalle(id) {

        setFormulario(null)
        setMensaje('')

        setPedidoSeleccionado(anterior =>
            anterior === id ? null : id
        )
    }

    // Actualizar los pedidos de la pantalla

    function recargarPedidos() {

        setPedidosActualizados(
            obtenerPedidos(emailUsuario)
        )
    }

    // Ejecutar las acciones

    function ejecutarAccion(pedido, accion) {

        setMensaje('')
        setFormulario(null)

        if (accion === 'Rastrear') {

            setPedidoSeleccionado(pedido.id)

            setMensaje(
                `Estado registrado: ${pedido.status}. ` +
                'No hay información de seguimiento del transportista.'
            )

            return
        }

        if (accion === 'Cancelar') {

            const confirmar = window.confirm(
                `¿Deseas cancelar el pedido ${pedido.id}?`
            )

            if (!confirmar) return

            try {

                actualizarPedido(
                    emailUsuario,
                    pedido.id,
                    'Cancelar'
                )

                recargarPedidos()

                setPedidoSeleccionado(pedido.id)

                setMensaje(
                    'Pedido cancelado correctamente.'
                )

            } catch (error) {

                setMensaje(error.message)
            }

            return
        }

        // Abrir formulario de incidencia o reseña

        setPedidoSeleccionado(pedido.id)

        setFormulario({
            id: pedido.id,
            accion,
            texto: accion === 'Reportar problema'
                ? pedido.incidencia?.texto ?? ''
                : pedido.resena?.texto ?? ''
        })
    }

    // Guardar incidencia o reseña

    function guardarFormulario(evento) {

        evento.preventDefault()

        try {

            actualizarPedido(
                emailUsuario,
                formulario.id,
                formulario.accion,
                formulario.texto
            )

            recargarPedidos()

            setMensaje(
                formulario.accion === 'Reportar problema'
                    ? 'Incidencia guardada localmente.'
                    : 'Reseña guardada localmente.'
            )

            setFormulario(null)

        } catch (error) {

            setMensaje(error.message)
        }
    }

    function volverAlInicio() {
        navigate('/home')
    }

    return (
        <section className="historial-pedidos">

            <h1>Mis pedidos</h1>

            <p className="historial-descripcion">

                {pedidosUltimoMes}

                {pedidosUltimoMes === 1
                    ? ' Pedido'
                    : ' Pedidos'}

                {' en el último mes'}

            </p>

            {!emailUsuario ? (

                <p>
                    Debes iniciar sesión para consultar
                    tus pedidos.
                </p>

            ) : pedidosOrdenados.length === 0 ? (

                <div className="historial-vacio">

                    <h2>No tienes pedidos registrados</h2>

                    <p>
                        Tus compras aparecerán aquí cuando
                        realices un pedido.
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

                                    <td>

                                        <button
                                            type="button"
                                            className="historial-pedido-id"
                                            title={pedido.id}
                                            aria-expanded={
                                                pedidoSeleccionado === pedido.id
                                            }
                                            aria-controls="historial-detalle"
                                            onClick={() =>
                                                verDetalle(pedido.id)
                                            }
                                        >
                                            {pedido.id}
                                        </button>

                                    </td>

                                    <td>
                                        {formatoFecha(pedido.date)}
                                    </td>

                                    <td>

                                        {pedido.items?.length
                                            ? pedido.items.map(producto =>
                                                producto.quantity > 1
                                                    ? `${producto.title} × ${producto.quantity}`
                                                    : producto.title
                                            ).join(', ')
                                            : 'No registrado'}

                                    </td>

                                    <td>
                                        {formatoMoneda.format(pedido.total)}
                                    </td>

                                    <td>
                                        {pedido.status}
                                    </td>

                                    <td>

                                        <div className="historial-acciones">

                                            {obtenerAcciones(
                                                pedido.status
                                            ).map((accion, index) => (

                                                <span key={accion}>

                                                    {index > 0 && ' · '}

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            ejecutarAccion(
                                                                pedido,
                                                                accion
                                                            )
                                                        }
                                                    >
                                                        {accion}
                                                    </button>

                                                </span>

                                            ))}

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

            {/* MENSAJES DE LAS OPERACIONES */}

            {mensaje && (
                <p
                    className="historial-mensaje"
                    role="status"
                >
                    {mensaje}
                </p>
            )}

            {/* DETALLE DEL PEDIDO */}

            <div id="historial-detalle">

                {detalle && (

                    <article className="historial-detalle">

                        <h2>
                            Detalle del pedido {detalle.id}
                        </h2>

                        <p>
                            Fecha: {formatoFecha(detalle.date)}
                        </p>

                        <p>
                            Estado: {detalle.status}
                        </p>

                        <p>
                            Correo: {detalle.userEmail}
                        </p>

                        <p>
                            Total: {formatoMoneda.format(detalle.total)}
                        </p>

                        <h3>Productos</h3>

                        {detalle.items?.length ? (

                            detalle.items.map(producto => (

                                <div
                                    key={`${producto.id}-${producto.format}`}
                                    className="historial-producto"
                                >

                                    {producto.cover && (
                                        <img
                                            src={producto.cover}
                                            alt={producto.title}
                                        />
                                    )}

                                    <div>

                                        <strong>
                                            {producto.title}
                                        </strong>

                                        <p>
                                            Cantidad: {producto.quantity}
                                        </p>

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
                                No se dispone del detalle
                                de los productos.
                            </p>

                        )}

                        {detalle.incidencia && (

                            <div>
                                <h3>Incidencia registrada</h3>
                                <p>{detalle.incidencia.texto}</p>
                            </div>

                        )}

                        {detalle.resena && (

                            <div>
                                <h3>Reseña registrada</h3>
                                <p>{detalle.resena.texto}</p>
                            </div>

                        )}

                        {/* FORMULARIO DE INCIDENCIA O RESEÑA */}

                        {formulario &&
                         formulario.id === detalle.id && (

                            <form
                                className="historial-formulario"
                                onSubmit={guardarFormulario}
                            >

                                <label htmlFor="historial-texto">

                                    {formulario.accion}

                                </label>

                                <textarea
                                    id="historial-texto"
                                    rows={5}
                                    maxLength={1000}
                                    required
                                    value={formulario.texto}
                                    onChange={evento =>
                                        setFormulario(anterior => ({
                                            ...anterior,
                                            texto: evento.target.value
                                        }))
                                    }
                                    placeholder={
                                        formulario.accion ===
                                        'Reportar problema'
                                            ? 'Describe el problema...'
                                            : 'Escribe tu opinión...'
                                    }
                                />

                                <small>
                                    La información se guardará
                                    localmente en este navegador.
                                </small>

                                <div className="historial-formulario-acciones">

                                    <button type="submit">
                                        Guardar
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFormulario(null)
                                        }
                                    >
                                        Cerrar
                                    </button>

                                </div>

                            </form>

                        )}

                        <button
                            type="button"
                            className="historial-cerrar-detalle"
                            onClick={() => {
                                setPedidoSeleccionado(null)
                                setFormulario(null)
                                setMensaje('')
                            }}
                        >
                            Cerrar detalle
                        </button>

                    </article>

                )}

            </div>

            <div className="historial-pie">

                <button
                    type="button"
                    className="historial-boton-inicio"
                    onClick={volverAlInicio}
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

export default HistorialPedidos
