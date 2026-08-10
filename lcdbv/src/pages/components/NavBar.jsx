import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  ChevronDown,
  Package,
  LogOut,
} from "lucide-react";
import { useCart } from "../../hooks/shoppingCart/cartContext";
import { useAuth } from "../../hooks/authentication/useAuth";
import { useSelector } from "react-redux";

const links = [
  { label: "Inicio", id: "inicio" },
  { label: "Productos", id: "productos" },
  { label: "Nosotros", id: "nosotros" },
  { label: "Contacto", id: "contacto" },
];

const Navbar = () => {
  const { logout } = useAuth();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openDrawer } = useCart();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navigate = useNavigate();

  const { username } = useSelector(
    (state) => state.authentication.userAuthenticated,
  );

  const { products } = useSelector((state) => state.shoppingCart);

  const handleLogout = () => {
    navigate("/login");
    logout();
    setOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const go = (id) => {
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
    }
    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-brand-forest/95 backdrop-blur-md border-b-2 border-brand-lime/30"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/images/logo-brownie-verde.png"
            alt="Logo"
            className="w-12 h-12 rounded-b-none border-brand-lime"
          />
          <div className="hidden sm:block">
            <div className="font-display text-brand-lime text-lg leading-none">
              Brownie
            </div>
            <div className="font-display text-brand-yellow text-lg leading-none">
              Verde
            </div>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="font-heading font-semibold text-brand-cream hover:text-brand-yellow transition-colors"
            >
              {l.label}
            </button>
          ))}

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen(!open)}
              className="list-none flex items-center gap-2 font-heading font-semibold text-brand-lime hover:text-brand-yellow transition-colors bg-brand-deep/50 px-3 py-2 rounded-full border-2 border-brand-lime/30 cursor-pointer select-none"
            >
              <div className="w-6 h-6 bg-brand-yellow text-brand-forest rounded-full flex items-center justify-center text-xs font-display">
                {username?.charAt(0).toUpperCase()}
              </div>

              <span className="max-w-25 truncate">{username}</span>

              <ChevronDown className="w-4 h-4" />
            </button>

            {open && (
              <div className=" absolute right-0 mt-2 min-w-50 bg-brand-deep border-2 border-brand-lime/30 rounded-lg shadow-lg z-50">
                <div className="px-4 py-2 font-heading text-brand-lime border-b border-brand-lime/20">
                  Mi cuenta
                </div>

                <Link
                  to={"/my-orders"}
                  onClick={() => setOpen(false)}
                  className="relative flex select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors  font-body cursor-pointer focus:bg-brand-forest focus:text-brand-yellow hover:bg-brand-forest hover:text-brand-yellow text-brand-cream"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Mis pedidos
                </Link>

                <div className="border-t border-brand-lime/20"></div>

                <button
                  onClick={() => {
                    handleLogout();
                    setOpen(false);
                  }}
                  className="w-full flex select-none items-center rounded-sm px-2 py-2 text-sm outline-none transition-colors  font-body cursor-pointer focus:bg-brand-forest focus:text-brand-yellow hover:bg-brand-forest hover:text-brand-yellow text-brand-cream"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>

          <button
            onClick={openDrawer}
            className="relative bg-brand-yellow text-brand-forest font-heading font-bold px-4 py-2 rounded-full border-2 border-brand-forest flex items-center gap-2 hover:scale-105 transition-transform"
            aria-label="Abrir carrito"
          >
            <ShoppingBag className="w-4 h-4" />
            Carrito
            {products.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-red text-brand-cream font-display text-xs min-w-5.5 h-5.5 px-1 rounded-full border-2 border-brand-forest flex items-center justify-center">
                {products.length}
              </span>
            )}
          </button>
        </div>

        {/* Mobile: cart + menu toggle */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={openDrawer}
            className="relative bg-brand-yellow text-brand-forest p-2 rounded-full border-2 border-brand-forest"
            aria-label="Abrir carrito"
          >
            <ShoppingBag className="w-5 h-5" />
            {products.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-red text-brand-cream font-display text-[10px] min-w-4.5 h-4.5 px-1 rounded-full border-2 border-brand-forest flex items-center justify-center">
                {products.length}
              </span>
            )}
          </button>
          <button
            className="text-brand-lime"
            onClick={() => setOpen(!open)}
            aria-label="menu"
          >
            {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-brand-forest border-t-2 border-brand-lime/30 py-4 px-4 space-y-3">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="block w-full text-left font-heading font-semibold text-brand-cream hover:text-brand-yellow py-2"
            >
              {l.label}
            </button>
          ))}

          <div className="border-t-2 border-dashed border-brand-lime/20 pt-3 space-y-3">
            <div className="flex items-center gap-2 text-brand-lime font-heading">
              <div className="w-8 h-8 bg-brand-yellow text-brand-forest rounded-full flex items-center justify-center text-sm font-display">
                {username?.charAt(0).toUpperCase()}
              </div>

              <span>Hola, {username}</span>
            </div>
          </div>

          <Link
            to="/my-orders"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 font-heading font-semibold text-brand-cream hover:text-brand-yellow py-2"
          >
            <Package className="w-4 h-4" />
            Mis pedidos
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 font-heading font-semibold text-brand-red py-2 w-full text-left"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>

          <Link
            to="/shopping-cart"
            onClick={() => setOpen(false)}
            className="block font-heading font-semibold text-brand-yellow py-2"
          >
            Ver carrito ({products.length})
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
