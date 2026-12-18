
import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import ProfileInfo from "../components/ProfileInfo";
import OrderHistory from "../components/OrderHistory";

import orders from "../data/orders";
import { useCart } from "../hooks/useCart.js";

import "../styles/Profile.css";

function Profile() {

  const navigate = useNavigate();
  const { changeAccount } = useCart();

  // Obtener el usuario autenticado
  const user = JSON.parse(
    sessionStorage.getItem("user")
  );

  // Obtener los pedidos del usuario
  const userOrders = orders.filter(
    (order) => order.userEmail === user.email
  );

  // Cerrar sesión
  const handleLogout = () => {

    sessionStorage.removeItem("user");
    changeAccount(null);

    navigate("/login", { replace: true });
  };

  return (
    <div className="page-container">

      <Header />

      <main className="main-content">

        <h1>Mi perfil</h1>

        <div className="profile-content">

          <ProfileInfo user={user} />

          <OrderHistory orders={userOrders} />

          <button
            type="button"
            className="profile-button"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Profile;
