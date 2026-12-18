import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.jsx'
import { BookDetail } from './pages/BookDetail.jsx'
import { Cart } from './pages/Cart.jsx'
import { Checkout } from './pages/Checkout.jsx'
import { CheckoutPayment } from './pages/CheckoutPayment.jsx'
import { CheckoutShipping } from './pages/CheckoutShipping.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import {
    InicioConConfirmacion,
    HistorialPedidosRuta
} from './pages/RutasPedidos.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Profile from './pages/Profile.jsx'
import CompraCancelada from './pages/CompraCancelada/CompraCancelada.jsx'



import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Acceso: estas páginas ya incluyen su propia cabecera y pie */}
        {/* Provisional: "/" muestra el login hasta que exista la Landing */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
         {/* PERFIL PROTEGIDO */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
 
        {/* Catálogo y libro: cabecera y pie desde Layout */}
        <Route element={<Layout />}>
          <Route path="/home" element={<InicioConConfirmacion />} />
          <Route
              path="/historial"
              element={
                  <ProtectedRoute>
                      <HistorialPedidosRuta />
                  </ProtectedRoute>
              }
          />
          <Route path="/book/:id" element={<BookDetail />} />
          <Route
            path="/compra-cancelada"
            element={
              <ProtectedRoute>
                <CompraCancelada />
              </ProtectedRoute>
            }
          />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>}>
            <Route index element={<CheckoutShipping />} />
            <Route path="payment" element={<CheckoutPayment />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      <Cart />
    </BrowserRouter>
  )
}

export default App
