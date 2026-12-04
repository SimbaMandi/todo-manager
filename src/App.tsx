import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";

type AuthPage = "login" | "register";

function AppContent() {
  const { currentUser } = useAuth();
  const [authPage, setAuthPage] = useState<AuthPage>("login");

  if (currentUser) return <DashboardPage />;

  if (authPage === "register") {
    return <RegisterPage onGoToLogin={() => setAuthPage("login")} />;
  }

  return <LoginPage onGoToRegister={() => setAuthPage("register")} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
