import { ShoppingBag } from "lucide-react";
import { useCart } from "../../hooks/shoppingCart/cartContext";
import ProductCard from "../product/ProductCard";
import { useLoaderData, useOutlet, useOutletContext } from "react-router-dom";
import { useSelector } from "react-redux";

const Products = () => {
  const { products, message } = useSelector((state) => state.products);

  const ProductsList = ({ products }) => {
    return products ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, key) => (
          <ProductCard key={key} product={product} />
        ))}
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <p className="font-body text-brand-cream/80 max-w-2xl mx-auto">
          Cada pieza está horneada a mano, con ingredientes seleccionados y
          mucha onda.
        </p>
      </div>
    );
  };

  return (
    <section
      id="productos"
      className="relative py-20 md:py-32 bg-brand-deep bg-smoke-texture"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
            — nuestros productos —
          </p>
          {}
          <h2 className="font-display text-4xl md:text-6xl text-brand-lime mb-4">
            El Menú de la Casa
          </h2>
          <p className="font-body text-brand-cream/80 max-w-2xl mx-auto">
            Cada pieza está horneada a mano, con ingredientes seleccionados y
            mucha onda.
          </p>
        </div>

        <ProductsList products={products} />
      </div>
    </section>
  );
};

export default Products;
