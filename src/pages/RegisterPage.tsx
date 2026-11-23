import LoginShow from "../components/auth/LoginShow";
import RegisterForm from "../components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <LoginShow />
      <div className="flex items-center justify-center p-8">
        <RegisterForm />
      </div>
    </div>
  );
}
