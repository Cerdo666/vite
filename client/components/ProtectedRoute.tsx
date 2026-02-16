import { Navigate, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import { getToken, getCurrentUser } from "../utils/auth";

interface ProtectedRouteProps {
  allowedRoles?: string[];  // Opcional: roles permitidos
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const token = getToken();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkRole() {
      const user = await getCurrentUser();
      setRole(user?.role || null);
      setLoading(false);
    }
    if (token) checkRole();
    else setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>;
  if (!token) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(role || '')) {
    return <Navigate to="/home" replace />;  // O página forbidden
  }

  return <Outlet />;
}