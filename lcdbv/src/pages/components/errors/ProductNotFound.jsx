export const ProductNotFound = () => {
  return (
    <>
      {/* Big 404 */}
      <div className="relative inline-block h-auto">
        <img src="/images/product-not-found.png" width={"350px"} />
        {/* Floating cookie inside the 0 */}
      </div>

      <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
        — oops, product not found —
      </p>
      <h2 className="font-display text-3xl md:text-5xl text-brand-cream mb-4">
        ¡Se nos escapó este producto!
      </h2>
      <p className="font-body text-brand-cream/70 text-lg max-w-xl mx-auto mb-2">
        Parece que <span className="text-brand-yellow">Galletín</span> se comió
        esta ruta 🍪 o simplemente no existe.
      </p>
      <p className="font-body text-brand-cream/50 text-sm mb-8 break-all">
        <code className="bg-brand-deep px-3 py-1 rounded-lg border border-brand-lime/20">
          {location.pathname}
        </code>
      </p>
    </>
  );
};
