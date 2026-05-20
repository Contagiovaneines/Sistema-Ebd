import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuthStore } from "../../stores/authStore";
import type { Role } from "../../types";

export function RequireRole({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const profile = useAuthStore((state) => state.profile);
  const location = useLocation();

  if (!profile) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (profile.role === "substituto" && profile.tempAccessExpiresAt) {
    const expired = new Date(profile.tempAccessExpiresAt) < new Date();
    if (expired) return <Navigate to="/login?expired=1" replace />;
  }

  if (profile.role === "ti") {
    return children;
  }

  if (!roles.includes(profile.role)) {
    const fallback = profile.role === "diretor" ? "/director/dashboard" : "/teacher/dashboard";
    return <Navigate to={fallback} replace />;
  }

  return children;
}
