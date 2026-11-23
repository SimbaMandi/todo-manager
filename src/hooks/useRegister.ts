import { useState, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";

export function useRegister(onSuccess: () => void) {
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in your name, email and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const result = register({ name, email, password });
    if (!result.success) {
      setError(result.error ?? "Registration failed.");
      return;
    }

    setError("");
    onSuccess();
  };

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    error,
    handleSubmit,
  };
}
