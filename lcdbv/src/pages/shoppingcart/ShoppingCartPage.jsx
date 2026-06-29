import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Tag,
  Truck,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { useCart } from "../../hooks/shoppingCart/cartContext";

const ShoppingCartPage = () => {
  const navigate = useNavigate();
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    shipping,
    total,
    totalItems,
    clearCart,
  } = useCart();

  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "VERDE10") {
      setDiscount(subtotal * 0.1);
      toast.success("Código aplicado 🎉", {
        description: "10% de descuento en tu compra",
      });
    } else if (promo.trim() === "") {
      toast.error("Ingresa un código primero");
    } else {
      toast.error("Código no válido 😢");
    }
  };

  const handleCheckout = () => {
    toast.success("Procesando tu pedido... 🍫", {
      description: "Redirigiendo al checkout",
    });

    setTimeout(() => {
      navigate("/checkout");
    }, 4000);
  };

  const finalTotal = Math.max(0, total - discount);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-forest text-brand-cream">
        <div className="container mx-auto px-4 pt-32 pb-20">
          <div className="max-w-md mx-auto text-center bg-brand-deep rounded-3xl p-12 sticker-border-lime">
            <div className="text-8xl mb-6 animate-float">🌿</div>
            <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-2">
              — ups —
            </p>
            <h1 className="font-display text-4xl text-brand-lime mb-4">
              Tu carrito está vacío
            </h1>
            <p className="font-body text-brand-cream/70 mb-8">
              Aún no has añadido ningún brownie ni cookie. Vamos a arreglarlo.
            </p>
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display px-8 py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Ir a comprar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream">
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 font-body text-sm">
          <Link
            to="/"
            className="text-brand-lime hover:text-brand-yellow transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Seguir comprando
          </Link>
        </div>

        {/* Header */}
        <div className="mb-10">
          <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-1">
            — tu selección —
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-brand-lime">
            Mi Carrito
          </h1>
          <p className="font-body text-brand-cream/70 mt-2">
            {totalItems} {totalItems === 1 ? "producto" : "productos"} en tu
            carrito
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="bg-brand-deep rounded-3xl p-5 sticker-border-lime flex gap-4 items-center"
              >
                <Link
                  to={`/producto/${item.slug}`}
                  className="bg-brand-lime/10 rounded-2xl p-3 w-24 h-24 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center hover:scale-105 transition-transform"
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
                    className="font-heading font-bold text-brand-lime hover:text-brand-yellow transition-colors text-lg block mb-1"
                  >
                    {item.name}
                  </Link>
                  <div className="font-body text-xs text-brand-cream/60 mb-3">
                    ${item.price.toFixed(2)} c/u
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center bg-brand-forest rounded-full border-2 border-brand-lime/30 p-1">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="w-8 h-8 rounded-full text-brand-lime hover:bg-brand-yellow hover:text-brand-forest flex items-center justify-center transition-colors"
                        aria-label="Disminuir"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-display text-brand-cream">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="w-8 h-8 rounded-full text-brand-lime hover:bg-brand-yellow hover:text-brand-forest flex items-center justify-center transition-colors"
                        aria-label="Aumentar"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl text-brand-yellow">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => {
                          removeItem(item.productId);
                          toast.success(`${item.name} eliminado`);
                        }}
                        className="text-brand-cream/50 hover:text-brand-red p-2 transition-colors"
                        aria-label="Eliminar"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-2">
              <button
                variant="ghost"
                onClick={() => {
                  clearCart();
                  toast.success("Carrito vaciado");
                }}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 text-brand-cream/70 hover:text-brand-red hover:bg-brand-deep/60 rounded-full"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Vaciar carrito
              </button>
              <Link to="/">
                <button
                  variant="ghost"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 text-brand-lime hover:text-brand-yellow hover:bg-brand-deep/60 rounded-full"
                >
                  Seguir comprando
                </button>
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-brand-deep rounded-3xl p-6 sticker-border-lime sticky top-28 space-y-4">
              <h2 className="font-display text-2xl text-brand-lime">
                Resumen del pedido
              </h2>

              {/* Promo */}
              <div className="bg-brand-forest rounded-2xl p-4 border-2 border-brand-lime/20">
                <label className="font-heading font-semibold text-brand-lime text-sm flex items-center gap-2 mb-2">
                  <Tag className="w-4 h-4" />
                  Código promocional
                </label>
                <div className="flex gap-2">
                  <input
                    placeholder="Ej: VERDE10"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    className="flex h-10 w-full px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-brand-deep border-2 border-brand-lime/30 text-brand-cream rounded-xl focus:border-brand-yellow"
                  />
                  <button
                    onClick={applyPromo}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-heading font-bold rounded-xl shrink-0"
                  >
                    Aplicar
                  </button>
                </div>
                <p className="font-body text-xs text-brand-cream/50 mt-2">
                  Prueba con{" "}
                  <span className="text-brand-yellow font-semibold">
                    VERDE10
                  </span>
                </p>
              </div>

              {/* Totals */}
              <div className="space-y-2 pb-4 border-b-2 border-dashed border-brand-lime/20">
                <div className="flex justify-between font-body text-brand-cream/70">
                  <span>Subtotal</span>
                  <span className="text-brand-cream">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between font-body text-brand-cream/70">
                  <span className="flex items-center gap-1">
                    <Truck className="w-4 h-4" />
                    Envío
                  </span>
                  <span className="text-brand-cream">
                    {shipping === 0 ? "Gratis 🎉" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between font-body text-brand-yellow">
                    <span>Descuento (10%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="font-heading font-bold text-brand-lime text-lg">
                  Total
                </span>
                <span className="font-display text-3xl text-brand-yellow">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>

              {subtotal < 25 && (
                <div className="bg-brand-lime/10 border border-brand-lime/30 rounded-xl p-3 font-body text-xs text-brand-cream/80 flex items-start gap-2">
                  <Truck className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                  <span>
                    Añade{" "}
                    <span className="text-brand-yellow font-semibold">
                      ${(25 - subtotal).toFixed(2)}
                    </span>{" "}
                    más para envío gratis 🌿
                  </span>
                </div>
              )}

              <button
                onClick={handleCheckout}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 w-full bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                Ir al checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>

              <div className="text-center font-body text-xs text-brand-cream/50">
                Pago seguro · Entrega 24h local
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;
