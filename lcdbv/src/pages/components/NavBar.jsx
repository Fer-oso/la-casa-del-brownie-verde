import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "../../hooks/shoppingCart/cartContext";

const links = [
  { label: "Inicio", id: "inicio" },
  { label: "Productos", id: "productos" },
  { label: "Nosotros", id: "nosotros" },
  { label: "Contacto", id: "contacto" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { totalItems, openDrawer } = useCart();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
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
            className="w-12 h-12 rounded-full border-2 border-brand-lime"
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

          <button
            onClick={openDrawer}
            className="relative bg-brand-yellow text-brand-forest font-heading font-bold px-4 py-2 rounded-full border-2 border-brand-forest flex items-center gap-2 hover:scale-105 transition-transform"
            aria-label="Abrir carrito"
          >
            <ShoppingBag className="w-4 h-4" />
            Carrito
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-red text-brand-cream font-display text-xs min-w-5.5 h-5.5 px-1 rounded-full border-2 border-brand-forest flex items-center justify-center">
                {totalItems}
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
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-red text-brand-cream font-display text-[10px] min-w-4.5 h-4.5 px-1 rounded-full border-2 border-brand-forest flex items-center justify-center">
                {totalItems}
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
          <Link
            to="/shopping-cart"
            onClick={() => setOpen(false)}
            className="block font-heading font-semibold text-brand-yellow py-2"
          >
            Ver carrito ({totalItems})
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
