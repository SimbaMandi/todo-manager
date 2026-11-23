import { useAuth } from "../../context/AuthContext";

export default function DashboardHeader() {
  const { currentUser, logout } = useAuth();

  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 shadow">
      <button
        onClick={logout}
        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
      >
        Logout
      </button>
      <span className="text-gray-700">Hi, {currentUser?.name}</span>
    </header>
  );
}
