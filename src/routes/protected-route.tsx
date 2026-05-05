import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ROUTE_PATHS } from "@/routes/paths";
import { useAuth } from "@/features/auth/hooks/use-auth";

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.login} replace state={{ from: location }} />;
  }

  return <Outlet />;
}
