import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import "../styles/Login.css";

// Usuario de prueba. Sus datos vienen precargados para que "Iniciar sesión"
// entre directamente y no frene el flujo de compra.
const DEMO_USER = {
  name: "Pablo",
  email: "pablo@hotmail.com",
  password: "123456"
};

function LoginForm() {
  const [email, setEmail] = useState(DEMO_USER.email);
  const [password, setPassword] = useState(DEMO_USER.password);
  const [error, setError] = useState(false);

  const navigate = useNavigate();
  const { state } = useLocation();
  const { changeAccount } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      email === DEMO_USER.email &&
      password === DEMO_USER.password
    ) {
      setError(false);

      // Guardar usuario de prueba
      sessionStorage.setItem(
        "user",
        JSON.stringify({
          name: DEMO_USER.name,
          email: email
        })
      );

      changeAccount(email);
      // Si venía del proceso de compra (/checkout o /checkout/payment), vuelve a él
      navigate(state?.from?.startsWith("/checkout") ? state.from : "/profile", { replace: true });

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
