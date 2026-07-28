export const PageNotFound = () => {
  return (
    <>
      {/* Big 404 */}
      <div className="relative inline-block h-auto">
        <h1 className="font-display text-[160px] md:text-[220px] leading-none text-brand-lime relative">
          <span className="inline-block hover:animate-wiggle -rotate-3">4</span>
          <span className="inline-block text-brand-yellow hover:animate-spin-slow  ">
            <img
              src="/images/product-cookie-chocolate.png"
              height={"250px"}
              width={"250px"}
            />
          </span>
          <span className="inline-block hover:animate-wiggle rotate-3">4</span>
        </h1>

        {/* Floating cookie inside the 0 */}
      </div>

      <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
        — oops, page not found —
      </p>
      <h2 className="font-display text-3xl md:text-5xl text-brand-cream mb-4">
        ¡Se nos escapó esta pagina!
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
