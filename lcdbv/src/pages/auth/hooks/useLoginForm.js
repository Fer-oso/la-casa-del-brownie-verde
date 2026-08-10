import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../hooks/authentication/useAuth";
import { useForm } from "../../../hooks/form/useForm";
import { useState } from "react";
import { toast } from "sonner";

export const useLoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const { formState, onInputChange } = useForm({ username: "", password: "" });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.username.trim() || !formState.password.trim()) {
      setError("Completa usuario y contraseña");
      return;
    }
    setLoading(true);

    const { status, error } = await login(
      formState.username,
      formState.password,
    );

    setLoading(false);

    if (status === "authenticated") {
      toast.success(`¡Bienvenido, ${formState.username}! 🌿`, {
        description: "Sesión iniciada correctamente",
      });

      navigate("/", { replace: true });
    } else {
      const message = error.message ?? "No se pudo iniciar sesión";
      setError(message);
      toast.error("No se pudo iniciar sesión: " + error.message);
    }
  };

  return { formState, onInputChange, loading, error, handleSubmit };
};
