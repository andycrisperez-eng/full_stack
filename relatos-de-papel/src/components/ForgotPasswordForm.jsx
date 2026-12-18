import { useState } from "react";
import "../styles/ForgotPassword.css";

function ForgotPasswordForm() {

  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulación de envío de correo
    setSuccess(true);
  };

  return (
    <form
      className="forgot-card"
      onSubmit={handleSubmit}
    >

      <p className="forgot-description">
        Te enviaremos un enlace para restablecerla.
      </p>

      <div className="forgot-group">

        <label htmlFor="forgot-email">
          Correo electrónico
        </label>

        <input
          type="email"
          id="forgot-email"
          placeholder="ejemplo@hotmail.com"
          value={email}
          autoComplete="email"
          onChange={(e) => {
            setEmail(e.target.value);
            setSuccess(false);
          }}
          required
        />

      </div>

      <div className="forgot-actions">

        {/* MENSAJE DE CONFIRMACIÓN */}

        {success && (
          <div className="forgot-success" role="status">
            <span>✓</span>
            <span>
              Te hemos enviado un correo con las instrucciones.
              (Simulación)
            </span>
          </div>
        )}

        {/* BOTÓN ENVIAR ENLACE */}

        <button
          type="submit"
          className="forgot-button"
        >
          Enviar enlace

          <span className="forgot-arrow">
            ›
          </span>

        </button>

      </div>

    </form>
  );
}

export default ForgotPasswordForm;
