import {
  useParams,
  Link,
  useNavigate,
  useLoaderData,
  useRouteError,
} from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Heart,
  Share2,
  Minus,
  Plus,
  Leaf,
  Check,
  Truck,
  Shield,
} from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../../hooks/shoppingCart/cartContext";
import { useProducts } from "../../hooks/products/useProducts";
import { DataRow } from "../components/DataRow";
import ErrorPage from "../components/errors/ErrorPage";
import { ProductNotFound } from "../components/errors/ProductNotFound";
import { useSelector } from "react-redux";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { product, error } = useSelector((state) => state.products);

  const { useGetRelatedProducts } = useProducts();

  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [liked, setLiked] = useState(false);

  const related = useGetRelatedProducts(product?.name, 3);

  const handleBuyNow = () => {
    toast.success("Yendo al checkout... 🍫", {
      description: `${product?.name} x${quantity} — $${(product?.price * quantity).toFixed(2)}`,
    });
    setTimeout(() => {
      navigate("/checkout", { state: { product: product || null, quantity } });
    }, 3000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copiado ✨");
  };

  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream">
      {/* Decorative background */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-60 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

      {error ? (
        <ErrorPage>
          <ProductNotFound />
        </ErrorPage>
      ) : (
        <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8 font-body text-sm">
            <Link
              to="/"
              className="text-brand-lime hover:text-brand-yellow transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Inicio
            </Link>
            <span className="text-brand-cream/40">/</span>
            <span className="text-brand-cream/70">{product.category.name}</span>
            <span className="text-brand-cream/40">/</span>
            <span className="text-brand-yellow font-semibold">
              {product.name}
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image gallery */}
            <div>
              <div className="relative bg-brand-deep rounded-3xl p-8 sticker-border-lime mb-4 aspect-square flex items-center justify-center overflow-hidden w-full h-96 2xl:h-125 ">
                {product.badge && (
                  <div className="absolute top-6 left-6 bg-brand-yellow text-brand-forest font-display text-sm px-4 py-2 rounded-full border-2 border-brand-forest -rotate-3 z-10">
                    {product.badge}
                  </div>
                )}
                <Leaf className="absolute top-6 right-6 w-10 h-10 text-brand-leaf/40 animate-float" />
                <img
                  src={product.images[selectedImage]?.downloadUrl}
                  alt={product.name}
                  className="w-full h-full object-contain animate-float"
                />
              </div>

              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`bg-brand-deep rounded-2xl p-3 aspect-square flex items-center justify-center border-2 transition-all ${
                        selectedImage === idx
                          ? "border-brand-yellow scale-105"
                          : "border-brand-lime/20 hover:border-brand-lime/60"
                      }`}
                    >
                      <img
                        src={img.downloadUrl}
                        alt={`${product.name} ${idx + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <div className="inline-block bg-brand-lime/20 text-brand-lime font-heading font-semibold px-3 py-1 rounded-full text-sm mb-4 border border-brand-lime/40">
                {product.category.name}
              </div>

              <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-1">
                — sabor de la casa —
              </p>
              <h1 className="font-display text-4xl md:text-5xl text-brand-lime mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1">
                  {Array.from({ length: product.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-brand-yellow text-brand-yellow"
                    />
                  ))}
                </div>
                <span className="font-body text-sm text-brand-cream/70">
                  (128 reseñas)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-end gap-3 mb-6">
                <span className="font-display text-5xl text-brand-yellow">
                  ${product.price.toFixed(2)}
                </span>
                <span className="font-body text-brand-cream/60 text-sm mb-2">
                  / {product.weight}
                </span>
              </div>

              <p className="font-body text-brand-cream/90 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {product.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-start gap-2 bg-brand-deep/60 rounded-xl p-3 border border-brand-lime/20"
                  >
                    <Check className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-brand-cream">
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quantity and actions */}
              <div className="bg-brand-deep rounded-3xl p-6 border-2 border-brand-lime/30 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-semibold text-brand-lime">
                    Cantidad
                  </span>
                  <div className="flex items-center gap-3 bg-brand-forest rounded-full border-2 border-brand-lime/40 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-9 h-9 rounded-full bg-brand-lime/10 hover:bg-brand-yellow hover:text-brand-forest text-brand-lime flex items-center justify-center transition-colors"
                      aria-label="Disminuir"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-display text-xl text-brand-cream w-8 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-9 h-9 rounded-full bg-brand-lime/10 hover:bg-brand-yellow hover:text-brand-forest text-brand-lime flex items-center justify-center transition-colors"
                      aria-label="Aumentar"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pb-4 mb-4 border-b-2 border-dashed border-brand-lime/20">
                  <span className="font-body text-brand-cream/70">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl text-brand-yellow">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => addItem(product, 1)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0  hover:bg-primary/90 h-10 px-4 bg-transparent! !hover:bg-transparent border-2 border-brand-lime text-brand-lime hover:text-brand-yellow hover:border-brand-yellow font-heading font-semibold py-6 rounded-full"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Añadir al carrito
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    Comprar ahora
                  </button>
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    variant="ghost"
                    onClick={() => {
                      setLiked(!liked);
                      toast.success(
                        liked
                          ? "Removido de favoritos"
                          : "Añadido a favoritos ❤️",
                      );
                    }}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 flex-1 text-brand-cream hover:text-brand-red hover:bg-brand-forest/60 rounded-full"
                  >
                    <Heart
                      className={`w-4 h-4 mr-2 ${liked ? "fill-brand-red text-brand-red" : ""}`}
                    />
                    Favorito
                  </button>
                  <button
                    variant="ghost"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 flex-1 text-brand-cream hover:text-brand-yellow hover:bg-brand-forest/60 rounded-full"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Compartir
                  </button>
                </div>
              </div>

              {/* Shipping info */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex gap-3 items-center bg-brand-deep/60 p-4 rounded-2xl border border-brand-lime/20">
                  <div className="bg-brand-yellow p-2 rounded-full border-2 border-brand-forest">
                    <Truck className="w-5 h-5 text-brand-forest" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-brand-lime text-sm">
                      Entrega 24h
                    </div>
                    <div className="font-body text-xs text-brand-cream/70">
                      En zona local
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 items-center bg-brand-deep/60 p-4 rounded-2xl border border-brand-lime/20">
                  <div className="bg-brand-yellow p-2 rounded-full border-2 border-brand-forest">
                    <Shield className="w-5 h-5 text-brand-forest" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-brand-lime text-sm">
                      Garantía
                    </div>
                    <div className="font-body text-xs text-brand-cream/70">
                      100% frescura
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details tabs */}
          <div className="mt-20 grid md:grid-cols-2 gap-8">
            <div className="bg-brand-deep rounded-3xl p-8 sticker-border-lime">
              <h3 className="font-display text-2xl text-brand-lime mb-4">
                Ingredientes
              </h3>
              <ul className="space-y-2">
                {product.ingredients.map((ing) => (
                  <li
                    key={ing}
                    className="flex items-center gap-2 font-body text-brand-cream/90"
                  >
                    <Leaf className="w-4 h-4 text-brand-leaf shrink-0" />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-deep rounded-3xl p-8 sticker-border-lime">
              <h3 className="font-display text-2xl text-brand-lime mb-4">
                Información del producto
              </h3>
              <div className="space-y-3 font-body">
                <DataRow label="Categoría" value={product.category.name} />
                <DataRow label="Peso" value={product.weight} />
                <DataRow label="Porciones" value={`${product.servings}`} />
                <DataRow label="Conservación" value="Ambiente fresco, 5 días" />
                <DataRow label="Origen" value="La Casa del Brownie Verde" />
              </div>
            </div>
          </div>

          {/* Related products */}
          {related?.length && (
            <div className="mt-20">
              <div className="text-center mb-10">
                <p className="font-script text-brand-yellow text-2xl -rotate-1">
                  — también te puede gustar —
                </p>
                <h3 className="font-display text-3xl md:text-4xl text-brand-lime">
                  Más de la casa
                </h3>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <RelatedCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const RelatedCard = ({ product }) => (
  <Link
    to={`/products/${product.name}`}
    className="bg-brand-forest rounded-3xl p-6 sticker-border-lime relative hover:-translate-y-2 transition-transform duration-300 group block"
  >
    <div className="bg-brand-lime/10 rounded-2xl p-4 mb-4 aspect-square flex items-center justify-center overflow-hidden">
      <img
        src={product.images[0].downloadUrl}
        alt={product.name}
        className="w-full h-full object-contain group-hover:scale-110 transition-transform"
      />
    </div>
    <h4 className="font-heading font-bold text-xl text-brand-lime mb-1">
      {product.name}
    </h4>
    <p className="font-body text-sm text-brand-cream/70 mb-3 line-clamp-2">
      {product.description}
    </p>
    <div className="flex justify-between items-center">
      <span className="font-display text-2xl text-brand-yellow">
        ${product.price.toFixed(2)}
      </span>
      <span className="font-heading text-brand-lime text-sm group-hover:text-brand-yellow transition-colors">
        Ver →
      </span>
    </div>
  </Link>
);

export default ProductDetail;
