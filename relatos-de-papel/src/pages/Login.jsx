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

      </main>

      <Footer />

    </div>
  );
}

export default Login;