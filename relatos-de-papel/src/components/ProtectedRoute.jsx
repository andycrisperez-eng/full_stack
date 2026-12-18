import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {
  const { pathname } = useLocation();

  let user = null;

  try {
    user = JSON.parse(
      sessionStorage.getItem("user")
    );
  } catch {
    sessionStorage.removeItem("user");
  }

  if (!user || !user.email || !user.name) {

    return <Navigate to="/login" replace state={{ from: pathname }} />;

  }

  return children;
}

export default ProtectedRoute;
