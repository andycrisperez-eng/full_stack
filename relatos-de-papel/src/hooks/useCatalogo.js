
import { useState } from 'react'

// Valores iniciales de los filtros
const filtrosIniciales = {
    precio: 'todos',
    formato: 'todos',
    fecha: 'todos',
    soloStock: false
}

export function useCatalogo(libros, orden = 'relevancia') {

    const [filtros, setFiltros] = useState(filtrosIniciales)

    const [fechaActual] = useState(() => Date.now())

    // Actualizar un filtro individual
    function actualizarFiltro(campo, valor) {
        setFiltros(filtrosActuales => ({
            ...filtrosActuales,
            [campo]: valor
        }))
    }

    // Restablecer los filtros
    function limpiarFiltros() {
        setFiltros(filtrosIniciales)
    }

    // Filtrar por precio
    function cumplePrecio(libro) {

        switch (filtros.precio) {

            case 'menos10':
                return libro.price < 10

            case '10a20':
                return libro.price >= 10 &&
                       libro.price <= 20

            case 'mas20':
                return libro.price > 20

            default:
                return true
        }
    }

    // Filtrar por fecha de lanzamiento
    function cumpleFecha(libro) {

        if (filtros.fecha === 'todos') {
            return true
        }

        const fechaLibro = Date.parse(libro.releaseDate)

        if (!Number.isFinite(fechaLibro)) {
            return false
        }

        const diasTranscurridos =
            (fechaActual - fechaLibro) /
            (1000 * 60 * 60 * 24)

        if (filtros.fecha === 'mes') {
            return diasTranscurridos >= 0 &&
                   diasTranscurridos <= 30
        }

        if (filtros.fecha === 'ano') {
            return diasTranscurridos >= 0 &&
                   diasTranscurridos <= 365
        }

        return true
    }

    // Aplicar los filtros
    const librosFiltrados = libros.filter(libro => {

        const precioValido = cumplePrecio(libro)

        const formatoValido =
            filtros.formato === 'todos' ||
            libro.format === filtros.formato

        const fechaValida = cumpleFecha(libro)

        const stockValido =
            !filtros.soloStock || libro.stock > 0

        return precioValido &&
               formatoValido &&
               fechaValida &&
               stockValido
    })

    // Crear una copia para no modificar
    // el catálogo original
    const librosOrdenados = [...librosFiltrados]

    // Clasificar los resultados
    switch (orden) {

        case 'precioAscendente':
            librosOrdenados.sort(
                (a, b) => a.price - b.price
            )
            break

        case 'precioDescendente':
            librosOrdenados.sort(
                (a, b) => b.price - a.price
            )
            break

        case 'recientes':
            librosOrdenados.sort(
                (a, b) =>
                    Date.parse(b.releaseDate) -
                    Date.parse(a.releaseDate)
            )
            break

        case 'popularidad':
            librosOrdenados.sort(
                (a, b) => b.popularity - a.popularity
            )
            break

        default:
            break
    }

    return {
        filtros,
        orden,
        actualizarFiltro,
        limpiarFiltros,
        librosOrdenados
    }
}
