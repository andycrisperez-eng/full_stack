
import { Link } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import ForgotPasswordForm from "../components/ForgotPasswordForm";

function ForgotPassword() {

  return (
    <div className="page-container">

      <Header />

      <main className="main-content">

        <h1>¿Olvidaste tu contraseña?</h1>

        <ForgotPasswordForm />

        <p className="forgot-back">

          <Link to="/login">
            Volver a iniciar sesión
          </Link>

        </p>

      </main>

      <Footer />

    </div>
  );
}

export default ForgotPassword;
