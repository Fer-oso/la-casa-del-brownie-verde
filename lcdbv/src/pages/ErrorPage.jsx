import { useEffect, useState } from "react";
import {
  isRouteErrorResponse,
  Link,
  useLocation,
  useNavigate,
  useRouteError,
} from "react-router-dom";
import { ArrowLeft, Home, Search, ShoppingBag } from "lucide-react";
import { PageNotFound } from "./components/errors/PageNotFound";

const suggestions = [
  { label: "Ver todos los productos", to: "/#productos", icon: ShoppingBag },
  { label: "Conocer los personajes", to: "/#personajes", icon: Search },
  { label: "Volver al inicio", to: "/", icon: Home },
];

const ErrorPage = ({ children }) => {
  const error = useRouteError();

  console.log(error);

  const location = useLocation();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    // Log the 404 in dev
    if (typeof console !== "undefined") {
      console.warn(`[404] Route not found: ${location.pathname}`);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      navigate("/", { replace: true });
      return;
    }
    const t = setTimeout(() => setCountdown((c) => (c ?? 1) - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown, navigate]);

  if (isRouteErrorResponse(error)) {
    // errores tipo throw new Response(...) o status code del loader
    return <p>asd</p>;
  }

  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream bg-smoke-texture overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-60 right-20 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {children}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display text-lg px-6 py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all w-full sm:w-auto"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Volver atrás
            </button>
            <Link to="/" className="w-full sm:w-auto">
              <button
                variant="ghost"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent h-10 bg-transparent! border-2 border-brand-lime text-brand-lime hover:text-brand-yellow hover:border-brand-yellow font-heading text-lg px-6 py-6 rounded-full w-full"
              >
                <Home className="w-5 h-5 mr-2" />
                Ir al inicio
              </button>
            </Link>
          </div>

          {/* Suggestions */}
          <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime max-w-2xl mx-auto">
            <p className="font-heading text-brand-lime text-sm uppercase tracking-wider mb-4">
              ¿Quizás buscabas esto?
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              {suggestions.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.label}
                    to={s.to}
                    className="bg-brand-forest border-2 border-brand-lime/20 rounded-2xl p-4 hover:border-brand-yellow hover:-translate-y-1 transition-all group"
                  >
                    <Icon className="w-6 h-6 text-brand-yellow mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <span className="font-body text-xs text-brand-cream group-hover:text-brand-yellow transition-colors block">
                      {s.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Auto redirect */}
          <div className="mt-8">
            {countdown === null ? (
              <button
                onClick={() => setCountdown(5)}
                className="font-body text-xs text-brand-cream/50 hover:text-brand-yellow transition-colors underline underline-offset-4"
              >
                ⏱️ Llevarme al inicio automáticamente en 5s
              </button>
            ) : (
              <p className="font-body text-sm text-brand-cream/70">
                🌿 Redirigiendo al inicio en{" "}
                <span className="text-brand-yellow font-display text-lg">
                  {countdown}
                </span>{" "}
                s...{" "}
                <button
                  onClick={() => setCountdown(null)}
                  className="underline text-brand-lime hover:text-brand-yellow ml-2"
                >
                  cancelar
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
