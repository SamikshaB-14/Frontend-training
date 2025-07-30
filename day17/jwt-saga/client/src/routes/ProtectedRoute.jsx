import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../provider/authProvider";

export const ProtectedRoute = () => {
  const { token } = useAuth();
  // this is the condition to check if no token is provided, it will redirect to login page.
  if (!token) return <Navigate to="/login" />;
  return <Outlet />;
};
