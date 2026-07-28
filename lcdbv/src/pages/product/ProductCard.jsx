import { ArrowRight, ShoppingBag, Star } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../hooks/shoppingCart/cartContext";
import { toast } from "sonner";
import { startAddProductToShoppingCart } from "../../store/shoppingcart/shoppingCartThunk";
import { useDispatch } from "react-redux";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { openDrawer } = useCart();

  const handleAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(startAddProductToShoppingCart(product));
    toast.success(`${product.name} añadido al carrito 🛒`, {
      description: `$${product.price.toFixed(2)} — ¡Buena elección!`,
      action: {
        label: "Ver carrito",
        onClick: () => openDrawer(),
      },
    });
  };

  return (
    <Link
      key={product.id}
      to={`/products/${product.name}`}
      className="bg-brand-forest rounded-3xl p-6 sticker-border-lime relative group hover:-translate-y-2 transition-transform duration-300 block"
    >
      {product.badge && (
        <div className="absolute -top-3 -right-3 bg-brand-yellow text-brand-forest font-display text-xs px-3 py-1 rounded-full border-2 border-brand-forest rotate-6 z-10">
          {product.badge}
        </div>
      )}

      <div className="bg-brand-lime/10 rounded-2xl p-4 mb-4 aspect-square flex items-center justify-center overflow-hidden">
        <img
          src={product.images[0]?.downloadUrl}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="flex items-center gap-1 mb-2">
        {Array.from({ length: product.rating }).map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 fill-brand-yellow text-brand-yellow"
          />
        ))}
      </div>

      <h3 className="font-heading font-bold text-xl text-brand-lime mb-2 group-hover:text-brand-yellow transition-colors">
        {product.name}
      </h3>
      <p className="font-body text-sm text-brand-cream/70 mb-4 min-h-15 line-clamp-3">
        {product.description}
      </p>

      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-2xl text-brand-yellow">
          ${product.price.toFixed(2)}
        </span>
        <button
          size="sm"
          onClick={(e) => handleAdd(e, product)}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-9 px-3 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-heading font-semibold rounded-full border-2 border-brand-forest hover:scale-105 transition-transform"
        >
          <ShoppingBag className="w-4 h-4 mr-1" />
          Añadir
        </button>
      </div>

      <div className="mt-4 pt-4 border-t-2 border-dashed border-brand-lime/20 flex items-center justify-end gap-1 text-brand-lime group-hover:text-brand-yellow font-heading text-sm transition-colors">
        Ver detalle
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};
export default ProductCard;
