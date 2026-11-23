import LoginShow from "../components/auth/LoginShow";
import LoginForm from "../components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <LoginShow />
      <div className="flex items-center justify-center p-8">
        <LoginForm />
      </div>
    </div>
  );
}
