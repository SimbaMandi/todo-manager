import type { User } from "./user";

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface AuthResult {
  success: boolean;
  error?: string;
}

export interface AuthContextType {
  currentUser: User | null;
  login: (input: LoginInput) => AuthResult;
  register: (input: RegisterInput) => AuthResult;
  logout: () => void;
}
