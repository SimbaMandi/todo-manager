import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";

type AuthPage = "login" | "register";

// Decides which screen to show. It must sit inside AuthProvider to use useAuth.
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
