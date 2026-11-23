import { createContext, useContext, useState, type ReactNode } from "react";
import { initialUsers } from "../data/users";
import type { User } from "../types/user";
import type {
  AuthContextType,
  AuthResult,
  LoginInput,
  RegisterInput,
} from "../types/auth";

const USERS_KEY = "app_users";
const CURRENT_USER_KEY = "app_current_user";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => load(USERS_KEY, initialUsers));
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    load<User | null>(CURRENT_USER_KEY, null)
  );

  const login = ({ email, password }: LoginInput): AuthResult => {
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );
    if (!found) return { success: false, error: "Wrong email or password." };
    setCurrentUser(found);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(found));
    return { success: true };
  };

  const register = ({ name, email, password }: RegisterInput): AuthResult => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { success: false, error: "An account with this email already exists." };
    }
    const newUser: User = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      password,
    };
    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
