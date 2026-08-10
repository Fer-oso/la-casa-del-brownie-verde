import { Leaf } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(rgba(4,50,18,0.85), rgba(4,50,18,0.95)), url('/images/hero-bg-smoke-leaves.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Floating decorative leaves */}
      <Leaf className="absolute top-20 left-10 w-16 h-16 text-brand-leaf opacity-40 animate-float" />
      <Leaf className="absolute bottom-32 right-12 w-20 h-20 text-brand-leaf opacity-30 animate-wiggle" />
      <Leaf
        className="absolute top-40 right-1/4 w-10 h-10 text-brand-lime opacity-40 animate-float"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo */}
          <div className="flex justify-center  animate-float">
            <img
              src="/images/logo-brownie-verde.png"
              alt="La Casa del Brownie Verde"
              className="w-56 2xl:w-72  sticker-shadow object-contain"
            />
          </div>

          <div className="">
            {/* Script tagline */}
            <p className="font-script text-brand-yellow text-3xl md:text-5xl mb-4 -rotate-2">
              — un viaje de sabor —
            </p>

            {/* Main headline */}
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-brand-lime mb-2 leading-tight">
              Dulces que te
              <br />
              <span className="text-brand-yellow">elevan el día</span>
            </h1>

            <p className="font-body text-brand-cream text-lg md:text-xl max-w-2xl mx-auto mb-3 opacity-90">
              Brownies y cookies artesanales hechos con amor, receta única de la
              casa. Sabores que abrazan, momentos que se comparten.
            </p>
          </div>
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              size="lg"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-11 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display text-lg px-8 py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              onClick={() =>
                document
                  .getElementById("productos")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver Productos 🍪
            </button>
            <button
              size="lg"
              variant="outline"
              className="bg-transparent! !hover:bg-transparent  border-brand-limehover:text-brand-yellow 
              inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 hover:bg-accent h-11  !hover:bg-transparent  text-brand-lime hover:text-brand-yellow  font-heading font-semibold text-lg px-8 py-6 rounded-full"
              onClick={() =>
                document
                  .getElementById("contacto")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Hacer pedido
            </button>
          </div>

          {/* Small stat badges */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { num: "+5K", label: "Clientes felices" },
              { num: "100%", label: "Artesanal" },
              { num: "24h", label: "Entrega local" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-brand-deep/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-brand-lime/30"
              >
                <div className="font-display text-brand-yellow text-2xl md:text-3xl">
                  {stat.num}
                </div>
                <div className="font-body text-brand-cream text-xs md:text-sm opacity-80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-12 md:h-20">
          <path
            fill="#0a4a1f"
            d="M0,32L60,37.3C120,43,240,53,360,53.3C480,53,600,43,720,37.3C840,32,960,32,1080,37.3C1200,43,1320,53,1380,58.7L1440,64L1440,80L0,80Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
