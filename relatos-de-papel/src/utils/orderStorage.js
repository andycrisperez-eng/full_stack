
import orders from '../data/orders.js'
import { BOOKS } from '../data/books.js'

const STORAGE_KEY = 'relatos-de-papel-pedidos'

function leerPedidosGuardados() {
    const datos = localStorage.getItem(STORAGE_KEY)
    return datos ? JSON.parse(datos) : []
}

export function registrarPedido({ userEmail, items, total }) {

    if (!userEmail || !items.length ||
        !Number.isFinite(total) || total < 0) {
        throw new Error('Los datos del pedido no son válidos')
    }

    const pedido = {
        id: `PED-${crypto.randomUUID()}`,

        userEmail: userEmail.trim().toLowerCase(),

        date: new Date().toISOString().slice(0, 10),

        items: items.map(item => {

            const libro = BOOKS.find(
                book => book.id === item.id
            )

            if (!libro) {
                throw new Error('Libro no encontrado')
            }

            return {
                id: item.id,
                title: libro.title,
                cover: libro.cover,
                format: item.format,
                price: item.price,
                quantity: item.quantity
            }
        }),

        total,

        status: 'En preparación'
    }

    const pedidos = leerPedidosGuardados()

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([pedido, ...pedidos])
    )

    return pedido
}


export function obtenerPedidos(emailUsuario) {

    if (!emailUsuario) return []

    const guardados = leerPedidosGuardados()

    const idsGuardados = new Set(
        guardados.map(pedido => pedido.id)
    )

    return [
        ...guardados,
        ...orders.filter(pedido =>
            !idsGuardados.has(pedido.id)
        )
    ]
        .filter(pedido =>
            pedido.userEmail?.toLowerCase() ===
            emailUsuario.trim().toLowerCase()
        )
        .sort((a, b) =>
            Date.parse(b.date) - Date.parse(a.date)
        )
}


// Actualizar un pedido perteneciente al usuario

export function actualizarPedido(
    emailUsuario,
    pedidoId,
    accion,
    texto = ''
) {

    const pedido = obtenerPedidos(emailUsuario).find(
        item => item.id === pedidoId
    )

    if (!pedido) {
        throw new Error('Pedido no encontrado')
    }

    const actualizado = { ...pedido }

    switch (accion) {

        case 'Cancelar':

            if (pedido.status !== 'En preparación') {
                throw new Error(
                    'Este pedido ya no puede cancelarse'
                )
            }

            actualizado.status = 'Cancelado'
            break

        case 'Reportar problema':

            if (pedido.status !== 'Entregado') {
                throw new Error('Acción no disponible')
            }

            if (!texto.trim()) {
                throw new Error('Describe el problema')
            }

            actualizado.incidencia = {
                texto: texto.trim(),
                fecha: new Date().toISOString()
            }

            break

        case 'Escribir reseña':

            if (pedido.status !== 'Entregado') {
                throw new Error('Acción no disponible')
            }

            if (!texto.trim()) {
                throw new Error('Escribe tu reseña')
            }

            actualizado.resena = {
                texto: texto.trim(),
                fecha: new Date().toISOString()
            }

            break

        default:
            throw new Error('Acción no válida')
    }

    const guardados = leerPedidosGuardados()

    const pedidosActualizados = [
        actualizado,
        ...guardados.filter(
            item => item.id !== pedidoId
        )
    ]

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(pedidosActualizados)
    )

    return actualizado
}


