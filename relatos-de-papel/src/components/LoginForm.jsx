
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Credenciales de prueba
    if (
      email === "pablo@hotmail.com" &&
      password === "123456"
    ) {
      setError(false);
      alert("Inicio de sesión exitoso");
    } else {
      setError(true);
    }
  };

  return (
    <form className="login-card" onSubmit={handleSubmit}>
      <p className="form-description">
        Ingresa tus credenciales para acceder
      </p>

      <div className="form-group">
        <label htmlFor="email">
          Correo electrónico
        </label>

        <input
          type="email"
          id="email"
          placeholder="ejemplo@hotmail.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(false);
          }}
          className={error ? "input-error" : ""}
          aria-invalid={error}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">
          Contraseña
        </label>

        <input
          type="password"
          id="password"
          placeholder="********"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(false);
          }}
          className={error ? "input-error" : ""}
          aria-invalid={error}
          required
        />
      </div>
      <div className="form-options">

  <label className="remember">
    <input type="checkbox" />
    Mantener sesión iniciada
  </label>

  <Link to="/forgot-password">
    ¿Olvidaste tu contraseña?
  </Link></div>

      

      {error && (
        <div className="error-message" role="alert">
          <span className="error-icon">!</span>
          <span>
            Correo o contraseña incorrectos.
            Inténtalo de nuevo.
          </span>
        </div>
      )}

      <button type="submit" className="login-button">
        Iniciar sesión
        <span className="button-arrow">›</span>
      </button>
    </form>
  );
}

export default LoginForm;
