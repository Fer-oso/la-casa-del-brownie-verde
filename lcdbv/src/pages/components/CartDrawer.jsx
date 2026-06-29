import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../../hooks/shoppingCart/cartContext";

const CartDrawer = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    shipping,
    total,
    totalItems,
  } = useCart();

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-60 transition-opacity duration-300 ${
          isDrawerOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeDrawer}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-110 bg-brand-forest z-70 border-l-4 border-brand-lime flex flex-col transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isDrawerOpen}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b-2 border-dashed border-brand-lime/30 bg-brand-deep">
          <div className="flex items-center gap-3">
            <div className="bg-brand-yellow p-2 rounded-full border-2 border-brand-forest">
              <ShoppingBag className="w-5 h-5 text-brand-forest" />
            </div>
            <div>
              <h2 className="font-display text-xl text-brand-lime">
                Tu carrito
              </h2>
              <p className="font-body text-xs text-brand-cream/70">
                {totalItems} {totalItems === 1 ? "producto" : "productos"}
              </p>
            </div>
          </div>
          <button
            onClick={closeDrawer}
            className="text-brand-lime hover:text-brand-yellow p-1 rounded-full hover:bg-brand-forest/60 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="text-7xl mb-4 animate-float">🌿</div>
              <h3 className="font-display text-2xl text-brand-lime mb-2">
                Tu carrito está vacío
              </h3>
              <p className="font-body text-brand-cream/70 text-sm mb-6">
                Aún no has añadido ninguna delicia. Vamos a resolverlo 🍫
              </p>
              <button
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display rounded-full sticker-border"
              >
                Ver productos
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="bg-brand-deep rounded-2xl p-3 border-2 border-brand-lime/20 flex gap-3"
                >
                  <Link
                    to={`/producto/${item.slug}`}
                    onClick={closeDrawer}
                    className="bg-brand-lime/10 rounded-xl p-2 w-20 h-20 shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/producto/${item.slug}`}
                      onClick={closeDrawer}
                      className="font-heading font-bold text-brand-lime hover:text-brand-yellow transition-colors text-sm line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <div className="font-display text-brand-yellow text-lg">
                      ${item.price.toFixed(2)}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-brand-forest rounded-full border border-brand-lime/30">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          className="w-7 h-7 rounded-full text-brand-lime hover:bg-brand-yellow hover:text-brand-forest flex items-center justify-center transition-colors"
                          aria-label="Disminuir"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center font-display text-brand-cream text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          className="w-7 h-7 rounded-full text-brand-lime hover:bg-brand-yellow hover:text-brand-forest flex items-center justify-center transition-colors"
                          aria-label="Aumentar"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-brand-cream/50 hover:text-brand-red p-1 transition-colors"
                        aria-label="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t-2 border-dashed border-brand-lime/30 p-5 bg-brand-deep space-y-3">
            <div className="flex justify-between font-body text-brand-cream/70 text-sm">
              <span>Subtotal</span>
              <span className="text-brand-cream">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-body text-brand-cream/70 text-sm">
              <span>Envío</span>
              <span className="text-brand-cream">
                {shipping === 0 ? "Gratis 🎉" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-brand-lime/20">
              <span className="font-heading font-bold text-brand-lime">
                Total
              </span>
              <span className="font-display text-2xl text-brand-yellow">
                ${total.toFixed(2)}
              </span>
            </div>

            <Link to="/shopping-cart" onClick={closeDrawer}>
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0  hover:bg-primary/90 h-10 px-4 py-2 w-full bg-transparent! !hover:bg-transparent border-2 border-brand-lime text-brand-lime hover:text-brand-yellow hover:border-brand-yellow font-heading font-semibold rounded-full">
                Ver carrito completo
              </button>
            </Link>
            <Link
              onClick={closeDrawer}
              to={"/checkout"}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 w-full bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              Ir al checkout
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
