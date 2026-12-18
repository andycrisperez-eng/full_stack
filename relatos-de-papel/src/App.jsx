import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.jsx'
import { BookDetail } from './pages/BookDetail.jsx'
import { Home } from './pages/Home.jsx'

// Rutas mínimas para trabajar el catálogo (P2).
// P1 añade Landing (/), Login, ProtectedRoute y AuthContext; P3 y P4 el resto.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/book/:id" element={<BookDetail />} />
        </Route>
        {/* Provisional hasta que exista la Landing */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
