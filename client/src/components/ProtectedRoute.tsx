import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({ role }: { role?: "admin" }) {
  const { token, user, loading } = useAuth();

  if (loading) {
    return <div className="grid min-h-[50vh] place-items-center text-sm text-slate-500 dark:text-slate-400">Loading session...</div>;
  }

  if (!token) return <Navigate to="/login" replace />;
  if (role === "admin" && user?.role !== "admin") return <Navigate to="/" replace />;
  return <Outlet />;
}