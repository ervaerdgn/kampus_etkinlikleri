import { useRef } from "react";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const hadUser = useRef(false);

  if (loading) return <p>Yükleniyor…</p>;

  if (user) {
    hadUser.current = true;
    return <>{children}</>;
  }


  if (hadUser.current) return null;


  return <Navigate to="/login" replace />;
}