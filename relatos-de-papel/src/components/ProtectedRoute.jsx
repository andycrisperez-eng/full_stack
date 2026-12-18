import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  let user = null;

  try {
    user = JSON.parse(
      sessionStorage.getItem("user")
    );
  } catch {
    sessionStorage.removeItem("user");
  }

  if (!user || !user.email || !user.name) {

    return <Navigate to="/login" replace />;

  }

  return children;
}

export default ProtectedRoute;
