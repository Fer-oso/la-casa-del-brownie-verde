export const ProductsNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className=" inline-block h-auto ">
        <img src="/images/products-not-found.png" width={"350px"} />
      </div>

      <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
        — oops, products not found —
      </p>
      <h2 className="font-display text-3xl md:text-5xl text-brand-cream mb-4">
        ¡Se nos acabaron los products!
      </h2>
      <p className="font-body text-brand-cream/70 text-lg max-w-xl mx-auto mb-2">
        Parece que <span className="text-brand-yellow">Biggie</span> se comió
        todos los productos
      </p>
      <p className="font-body text-brand-cream/50 text-sm mb-8 break-all"></p>
    </div>
  );
};
