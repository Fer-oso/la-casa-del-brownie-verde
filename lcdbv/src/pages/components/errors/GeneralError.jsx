import { useRouteError } from "react-router-dom";

export const GeneralError = () => {
  const error = useRouteError();

  console.log({ error });

  if (error?.code === 503) {
    return (
      <div className="min-h-screen bg-brand-forest text-brand-cream bg-smoke-texture overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-60 right-20 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative inline-block h-auto">
                <img src="/images/service-unavailable.png" width={"350px"} />
              </div>

              <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
                — oops,servicio no disponible —
              </p>
              <h2 className="font-display text-3xl md:text-5xl text-brand-cream mb-4">
                ¡Se nos prendio fuego el horno!
              </h2>
              <p className="font-body text-brand-cream/70 text-lg max-w-xl mx-auto mb-2">
                Parece que <span className="text-brand-yellow">Triple C</span>{" "}
                va a tener que encargarse...
              </p>
              <p className="font-body text-brand-cream/70 text-lg max-w-xl mx-auto mb-2">
                Reporta el siguiente error al administrador
              </p>
              <p className="font-body text-brand-cream/50 text-sm mb-8 break-all">
                {error.message}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream bg-smoke-texture overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-60 right-20 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative inline-block h-auto">
              <h1 className="font-display text-[160px] md:text-[220px] leading-none text-brand-lime relative">
                <span className="inline-block text-brand-yellow hover:animate-spin-slow  ">
                  <img src="/images/general-error.png" />
                </span>
              </h1>

              {/* Floating cookie inside the 0 */}
            </div>

            <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
              — oops, something went wrong —
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-brand-cream mb-4">
              ¡Algo salió mal!
            </h2>
            <p className="font-body text-brand-cream/70 text-lg max-w-xl mx-auto mb-2">
              Nosotros estamos en otra. Habla con el administrador y dile que
              tienes este error
            </p>
            <p> {error.stack}</p>
            <p className="font-body text-brand-cream/50 text-sm mb-8 break-all">
              <code className="bg-brand-deep px-3 py-1 rounded-lg border border-brand-lime/20">
                {location.pathname}
              </code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
