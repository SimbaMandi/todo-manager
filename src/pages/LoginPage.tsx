import LoginShow from "../components/auth/LoginShow";
import LoginForm from "../components/auth/LoginForm";

interface LoginPageProps {
  onGoToRegister: () => void;
}

export default function LoginPage({ onGoToRegister }: LoginPageProps) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <LoginShow />
      <div className="flex items-center justify-center p-8">
        <LoginForm onGoToRegister={onGoToRegister} />
      </div>
    </div>
  );
}
