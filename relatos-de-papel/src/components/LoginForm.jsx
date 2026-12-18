import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import "../styles/Login.css";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const navigate = useNavigate();
  const { state } = useLocation();
  const { changeAccount } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Usuario existente de prueba
    if (
      email === "pablo@hotmail.com" &&
      password === "123456"
    ) {
      setError(false);

      // Guardar usuario de prueba
      sessionStorage.setItem(
        "user",
        JSON.stringify({
          name: "Pablo",
          email: email
        })
      );

      changeAccount(email);
      navigate(state?.from === "/checkout" ? "/checkout" : "/profile", { replace: true });

    } else {
      setError(true);
    }
  };

  return (
    <form
      className="login-card"
      onSubmit={handleSubmit}
    >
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
          autoComplete="email"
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
          autoComplete="current-password"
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

  <Link
    to="/forgot-password"
    className="forgot-password-link"
  >
    ¿Olvidaste tu contraseña?
  </Link>

</div>

      {error && (
        <div className="error-message" role="alert">
          <span className="error-icon">!</span>
          <span>
            Correo o contraseña incorrectos.
            Inténtalo de nuevo.
          </span>
        </div>
      )}

      <button
        type="submit"
        className="login-button"
      >
        Iniciar sesión
        <span className="button-arrow">›</span>
      </button>
    </form>
  );
}

export default LoginForm;
