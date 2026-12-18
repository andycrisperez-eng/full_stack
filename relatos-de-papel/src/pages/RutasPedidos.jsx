
import { useLocation, useNavigate } from 'react-router-dom'
import { Home } from './Home.jsx'

import ConfirmacionCompra from './ConfirmacionCompra/ConfirmacionCompra.jsx'

import HistorialPedidos from './HistorialPedidos/HistorialPedidos.jsx'

import { obtenerPedidos } from '../utils/orderStorage.js'

export function InicioConConfirmacion() {

    const location = useLocation()
    const navigate = useNavigate()

    const user = JSON.parse(
        sessionStorage.getItem('user')
    )

    const pedidoId = location.state?.pedidoConfirmadoId

    const pedido = pedidoId
        ? obtenerPedidos(user?.email).find(
            item => item.id === pedidoId
        )
        : null

    if (!pedido) {
        return <Home />
    }

    return (
        <ConfirmacionCompra
            pedido={pedido}
            onVerOrden={() => navigate('/historial', {
                replace: true
            })}
            onVolverInicio={() => navigate('/home', {
                replace: true,
                state: null
            })}
        />
    )
}

export function HistorialPedidosRuta() {

    const user = JSON.parse(
        sessionStorage.getItem('user')
    )

    return (
        <HistorialPedidos
            pedidos={obtenerPedidos(user?.email)}
            emailUsuario={user?.email}
        />
    )
}
