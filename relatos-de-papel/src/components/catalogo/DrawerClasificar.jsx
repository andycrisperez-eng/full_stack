
import { X } from 'lucide-react'
import './Drawers.css'

function DrawerClasificar({
    orden,
    setOrden,
    cerrar
}) {

    // Opciones de clasificación
    const opciones = [
        {
            valor: 'popularidad',
            texto: 'Popularidad'
        },
        {
            valor: 'precioAscendente',
            texto: 'Precio: menor a mayor'
        },
        {
            valor: 'precioDescendente',
            texto: 'Precio: mayor a menor'
        },
        {
            valor: 'recientes',
            texto: 'Más recientes'
        }
    ]

    return (
        <aside
            className="drawer-catalogo"
            aria-label="Clasificar catálogo"
        >

            <div className="drawer-encabezado">

                <h2>Clasificar</h2>

                <button
                    type="button"
                    className="cerrar-drawer"
                    aria-label="Cerrar clasificación"
                    onClick={cerrar}
                >
                    <X size={22} />
                </button>

            </div>

            <fieldset
                className="grupo-filtro"
                aria-label="Criterio de clasificación"
            >

                {opciones.map(opcion => (

                    <label key={opcion.valor}>

                        <input
                            type="radio"
                            name="clasificar"
                            value={opcion.valor}
                            checked={orden === opcion.valor}
                            onChange={() =>
                                setOrden(opcion.valor)
                            }
                        />

                        {opcion.texto}

                    </label>

                ))}

            </fieldset>

        </aside>
    )

}

export default DrawerClasificar
