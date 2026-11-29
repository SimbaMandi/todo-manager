import type { ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  if (!currentUser) {
    window.location.replace("/login");
    return null;
  }
  return <>{children}</>;
}
