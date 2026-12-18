
import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import './CompraCancelada.css'

function CompraCancelada() {

    const navigate = useNavigate()

    function volverAlInicio() {
        navigate('/home', { replace: true })
    }

    return (
        <section className="compra-cancelada">

            <h1>Tu compra ha sido cancelada</h1>

            <div className="compra-cancelada-icono">
                <X size={54} strokeWidth={3} aria-hidden="true" />
            </div>

            <h2>Compra cancelada con éxito</h2>

            <div className="compra-cancelada-mensaje">

                <p>No se ha realizado ningún cargo.</p>

                <p>
                    Los productos permanecen en tu carrito
                    de compras.
                </p>

            </div>

            <button
                type="button"
                className="compra-cancelada-boton"
                onClick={volverAlInicio}
            >
                Volver al inicio
            </button>

        </section>
    )
}

export default CompraCancelada
