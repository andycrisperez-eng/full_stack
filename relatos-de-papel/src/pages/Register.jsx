
import Header from "../components/Header";
import Footer from "../components/Footer";
import RegisterForm from "../components/RegisterForm";

function Register() {
  return (
    <div className="page-container">

      <Header />

      <main className="main-content">

        <h1>Crea tu cuenta</h1>

        <RegisterForm />

      </main>

      <Footer />

    </div>
  );
}

export default Register;
