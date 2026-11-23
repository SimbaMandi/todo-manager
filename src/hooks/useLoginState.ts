import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function useLoginState() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const result = login({ email, password });
    if (!result.success) {
      setError(result.error ?? "Login failed.");
      return;
    }

    setError("");
    navigate("/dashboard");
  };

  return { email, setEmail, password, setPassword, error, handleSubmit };
}
