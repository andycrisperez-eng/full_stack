
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LoginForm from "../components/LoginForm";

function Login() {
  return (
    <div className="page-container">

      <Header />

      <main className="main-content">

        <h1>
          Inicia sesión para continuar con tu compra
        </h1>

        <LoginForm />

        <p className="register-text">
          ¿No tienes una cuenta?{" "}
          <Link to="/register">
            Regístrate
          </Link>
        </p>

      </main>

      <Footer />

    </div>
  );
}

export default Login;
