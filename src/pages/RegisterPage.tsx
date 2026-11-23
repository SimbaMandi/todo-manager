import LoginShow from "../components/auth/LoginShow";
import RegisterForm from "../components/auth/RegisterForm";

interface RegisterPageProps {
  onGoToLogin: () => void;
}

export default function RegisterPage({ onGoToLogin }: RegisterPageProps) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <LoginShow />
      <div className="flex items-center justify-center p-8">
        <RegisterForm onGoToLogin={onGoToLogin} />
      </div>
    </div>
  );
}
