import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Register.css";

function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Validar nombre completo
    if (name.trim() === "") {
      setError("Ingresa tu nombre completo.");
      return;
    }

    // Validar longitud de contraseña
    if (password.length < 8) {
      setError("La contraseña debe tener mínimo 8 caracteres.");
      return;
    }

    // Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    // Validar aceptación de términos
    if (!terms) {
      setError("Debes aceptar los términos y condiciones.");
      return;
    }

    // Simulación de registro exitoso
    setSuccess("Validación correcta. Registro pendiente de conexión.");

    // Limpiar formulario
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setTerms(false);
  };

  return (
    <form
      className="register-card"
      onSubmit={handleSubmit}
    >
      <p className="register-description">
        Ingresa tus credenciales para acceder
      </p>

      <div className="register-grid">

        {/* NOMBRE COMPLETO */}
        <div className="register-group">
          <label htmlFor="name">
            Nombre Completo
          </label>

          <input
            type="text"
            id="name"
            placeholder="Juan Del Real"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
              setSuccess("");
            }}
            autoComplete="name"
            required
          />
        </div>

        {/* CORREO ELECTRÓNICO */}
        <div className="register-group">
          <label htmlFor="register-email">
            Correo electrónico
          </label>

          <input
            type="email"
            id="register-email"
            placeholder="pablo@hotmail.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
              setSuccess("");
            }}
            autoComplete="email"
            required
          />
        </div>

        {/* CONTRASEÑA */}
        <div className="register-group">
          <label htmlFor="register-password">
            Contraseña
          </label>

          <input
            type="password"
            id="register-password"
            placeholder="********"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
              setSuccess("");
            }}
            autoComplete="new-password"
            required
          />
        </div>

        {/* CONFIRMAR CONTRASEÑA */}
        <div className="register-group">
          <label htmlFor="confirm-password">
            Repite tu contraseña
          </label>

          <input
            type="password"
            id="confirm-password"
            placeholder="********"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
              setSuccess("");
            }}
            autoComplete="new-password"
            required
          />
        </div>

      </div>

      {/* ENLACE AL LOGIN */}
      <div className="register-login-link">
        ¿Ya tienes cuenta?{" "}
        <Link to="/login">
          Inicia sesión
        </Link>
      </div>

      {/* MENSAJE DE ERROR */}
      {error && (
        <div className="register-error" role="alert">
          ⓘ {error}
        </div>
      )}

      {/* MENSAJE EXITOSO */}
      {success && (
        <div className="register-success" role="status">
          {success}
        </div>
      )}

      {/* TÉRMINOS Y BOTÓN */}
      <div className="register-actions">

        <label className="register-terms">
          <input
            type="checkbox"
            checked={terms}
            onChange={(e) => {
              setTerms(e.target.checked);
              setError("");
              setSuccess("");
            }}
          />

          Acepto los términos y la política de privacidad
        </label>

        <button
          type="submit"
          className="register-button"
        >
          Crea tu cuenta
          <span className="register-arrow">›</span>
        </button>

      </div>
    </form>
  );
}

export default RegisterForm;
