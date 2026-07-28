import React from "react";
import { Link } from "react-router-dom";

export const ShoppingCartEmpty = () => (
  <div className="min-h-screen bg-brand-forest text-brand-cream">
    <div className="container mx-auto px-4 pt-32 pb-20">
      <div className="max-w-md mx-auto text-center bg-brand-deep rounded-3xl p-12 sticker-border-lime">
        <div className="text-7xl mb-6">
          <img
            src="images/shopping-cart-empty.png"
            alt="Carrito de compras vacío"
          />
        </div>
        <h1 className="font-display text-3xl text-brand-lime mb-4">
          No hay productos para procesar
        </h1>
        <p className="font-body text-brand-cream/70 mb-6">
          Añade productos a tu carrito antes de ir al checkout.
        </p>
        <Link
          to={"/"}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display rounded-full sticker-border"
        >
          Ver productos
        </Link>
      </div>
    </div>
  </div>
);
