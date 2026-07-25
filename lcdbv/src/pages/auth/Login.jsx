import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, LogIn, User } from "lucide-react";

import { toast } from "sonner";
import { useAuth } from "../../hooks/authentication/useAuth";
import { useSelector } from "react-redux";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Completa usuario y contraseña");
      return;
    }
    setLoading(true);

    const { status, error } = await login(username, password);

    setLoading(false);

    if (status === "authenticated") {
      toast.success(`¡Bienvenido, ${username}! 🌿`, {
        description: "Sesión iniciada correctamente",
      });

      navigate("/", { replace: true });
    } else {
      const message = error.message ?? "No se pudo iniciar sesión";
      setError(message);
      toast.error(error.message ?? "Error al iniciar sesión");
    }
  };

  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream">
      {/* Decorative blobs */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 pt-16  relative z-10">
        <div className="max-w-md mx-auto">
          <div className="bg-brand-deep rounded-3xl p-8 md:p-10 sticker-border-lime relative">
            {/* Decorative sticker */}
            <div className="absolute -top-4 -right-4 bg-brand-yellow text-brand-forest font-display text-xs px-3 py-1.5 rounded-full border-2 border-brand-forest rotate-12">
              🔐 Zona privada
            </div>

            <div className="text-center mb-8">
              <div className="w-48 h-48 mx-auto mb-4 rounded-full flex items-center justify-center">
                <img
                  src="/images/logo-brownie-verde.png"
                  alt="La Casa del Brownie Verde"
                  className="sticker-shadow"
                />
              </div>
              <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-1">
                — bienvenido de vuelta —
              </p>
              <h1 className="font-display text-4xl text-brand-lime">
                Iniciar Sesión
              </h1>
              <p className="font-body text-brand-cream/70 text-sm mt-2">
                Entra para ver tu historial y gestionar tus pedidos 🌿
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="username"
                  className="font-heading text-brand-cream text-sm mb-2 block"
                >
                  Usuario
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-brand-cream/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="admin"
                    autoComplete="username"
                    className="flex w-full px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl pl-9 h-12 focus:border-brand-yellow"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="font-heading text-brand-cream text-sm mb-2 block"
                >
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-brand-cream/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••"
                    autoComplete="current-password"
                    className="flex w-full px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl pl-9 pr-10 h-12 focus:border-brand-yellow"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-cream/50 hover:text-brand-yellow transition-colors"
                    aria-label={
                      showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-brand-red/10 border-2 border-brand-red/40 rounded-xl px-4 py-3 font-body text-sm text-brand-red">
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 w-full bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display text-lg py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-brand-forest border-t-transparent rounded-full animate-spin" />
                    Entrando...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <LogIn className="w-5 h-5" />
                    Entrar
                  </span>
                )}
              </button>
            </form>

            {/* Demo hint */}
            <div className="mt-6 pt-6 border-t-2 border-dashed border-brand-lime/20 text-center">
              <p className="font-body text-xs text-brand-cream/60 mb-2">
                💡 Credenciales de demostración:
              </p>
              <div className="inline-flex gap-3 font-mono text-xs">
                <span className="bg-brand-forest px-3 py-1.5 rounded-lg border border-brand-lime/30">
                  <span className="text-brand-cream/50">usuario:</span>{" "}
                  <span className="text-brand-yellow font-bold">admin</span>
                </span>
                <span className="bg-brand-forest px-3 py-1.5 rounded-lg border border-brand-lime/30">
                  <span className="text-brand-cream/50">pass:</span>{" "}
                  <span className="text-brand-yellow font-bold">1234</span>
                </span>
              </div>
            </div>
          </div>

          <p className="text-center font-body text-xs text-brand-cream/50 mt-6">
            🍫 La Casa del Brownie Verde — Zona de clientes
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
