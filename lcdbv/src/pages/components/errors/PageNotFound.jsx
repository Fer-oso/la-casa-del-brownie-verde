export const PageNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="relative inline-block h-auto">
        <img src="/images/not-found-page.png" />
      </div>

      <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
        — oops, page not found —
      </p>
      <h2 className="font-display text-3xl md:text-5xl text-brand-cream mb-4">
        ¡Se nos escapó esta pagina!
      </h2>
      <p className="font-body text-brand-cream/70 text-lg max-w-xl mx-auto mb-2">
        Parece que <span className="text-brand-yellow">Biggie</span> se olvido
        de programar esta ruta.
      </p>
      <p className="font-body text-brand-cream/50 text-sm mb-8 break-all">
        <code className="bg-brand-deep px-3 py-1 rounded-lg border border-brand-lime/20">
          {location.pathname}
        </code>
      </p>
    </div>
  );
};
