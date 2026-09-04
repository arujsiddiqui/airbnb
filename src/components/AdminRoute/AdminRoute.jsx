import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { isAdminUser } from "../../config/admin";
import { toast } from "react-toastify";

function AdminRoute({ children }) {
  const { currentUser, loading } = useContext(AuthContext);

  if (loading) return null;

  if (!currentUser) return <Navigate to="/login" replace />;

  if (!isAdminUser(currentUser)) {
    toast.error("Host access is restricted to the site owner.");
    return <Navigate to="/" replace />;
  }

  return children;
}

export default AdminRoute;
