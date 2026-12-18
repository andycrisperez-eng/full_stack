
import { X } from 'lucide-react'
import './Drawers.css'

function DrawerFiltros({
    filtros,
    actualizarFiltro,
    limpiarFiltros,
    cerrar
}) {

    return (
        <aside
            className="drawer-catalogo"
            aria-label="Filtros del catálogo"
        >

            <div className="drawer-encabezado">

                <h2>Filtros</h2>

                <button
                    type="button"
                    className="cerrar-drawer"
                    aria-label="Cerrar filtros"
                    onClick={cerrar}
                >
                    <X size={22} />
                </button>

            </div>

            {/* FILTRO POR PRECIO */}

            <fieldset className="grupo-filtro">

                <legend>Precio</legend>

                <label>
                    <input
                        type="radio"
                        name="precio"
                        checked={filtros.precio === 'menos10'}
                        onChange={() =>
                            actualizarFiltro('precio', 'menos10')
                        }
                    />
                    Menos de 10 €
                </label>

                <label>
                    <input
                        type="radio"
                        name="precio"
                        checked={filtros.precio === '10a20'}
                        onChange={() =>
                            actualizarFiltro('precio', '10a20')
                        }
                    />
                    10 € – 20 €
                </label>

                <label>
                    <input
                        type="radio"
                        name="precio"
                        checked={filtros.precio === 'mas20'}
                        onChange={() =>
                            actualizarFiltro('precio', 'mas20')
                        }
                    />
                    Más de 20 €
                </label>

            </fieldset>

            {/* FILTRO POR FORMATO */}

            <fieldset className="grupo-filtro">

                <legend>Formato</legend>

                <label>
                    <input
                        type="radio"
                        name="formato"
                        checked={filtros.formato === 'fisico'}
                        onChange={() =>
                            actualizarFiltro('formato', 'fisico')
                        }
                    />
                    Físico
                </label>

                <label>
                    <input
                        type="radio"
                        name="formato"
                        checked={filtros.formato === 'digital'}
                        onChange={() =>
                            actualizarFiltro('formato', 'digital')
                        }
                    />
                    Digital
                </label>

            </fieldset>

            {/* FILTRO POR FECHA */}

            <fieldset className="grupo-filtro">

                <legend>Fecha de lanzamiento</legend>

                <label>
                    <input
                        type="radio"
                        name="fecha"
                        checked={filtros.fecha === 'mes'}
                        onChange={() =>
                            actualizarFiltro('fecha', 'mes')
                        }
                    />
                    Último mes
                </label>

                <label>
                    <input
                        type="radio"
                        name="fecha"
                        checked={filtros.fecha === 'ano'}
                        onChange={() =>
                            actualizarFiltro('fecha', 'ano')
                        }
                    />
                    Último año
                </label>

            </fieldset>

            {/* FILTRO POR DISPONIBILIDAD */}

            <fieldset className="grupo-filtro">

                <legend>Disponibilidad</legend>

                <label>
                    <input
                        type="checkbox"
                        checked={filtros.soloStock}
                        onChange={evento =>
                            actualizarFiltro(
                                'soloStock',
                                evento.target.checked
                            )
                        }
                    />
                    Solo en stock
                </label>

            </fieldset>

            {/* LIMPIAR FILTROS */}

            <div className="drawer-pie">

                <button
                    type="button"
                    className="boton-limpiar"
                    onClick={limpiarFiltros}
                >
                    Limpiar
                </button>

            </div>

        </aside>
    )
}

export default DrawerFiltros
