import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Martina G.",
    role: "Cliente fiel",
    text: "Los brownies de La Casa son OTRA historia. No hay nada parecido en la ciudad. Siempre pido doble.",
    avatar: "🧁",
    rating: 5,
    rotation: "-rotate-2",
  },
  {
    name: "Pablo R.",
    role: "Foodie",
    text: "Las cookies son crujientes por fuera y se derriten por dentro. El combo de la casa es perfecto para compartir.",
    avatar: "🍪",
    rating: 5,
    rotation: "rotate-1",
  },
  {
    name: "Lucía M.",
    role: "Cliente nueva",
    text: "Encontré mi nuevo lugar favorito. Los personajes me hicieron sonreír y el sabor me atrapó para siempre.",
    avatar: "🌿",
    rating: 5,
    rotation: "-rotate-1",
  },
  {
    name: "Diego T.",
    role: "Amante del chocolate",
    text: "El brownie doble es una experiencia espiritual. Punto. No hay más que decir.",
    avatar: "✨",
    rating: 5,
    rotation: "rotate-2",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-32 bg-brand-deep bg-smoke-texture">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-script text-brand-yellow text-3xl md:text-4xl rotate-1 mb-2">
            — dicen de nosotros —
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-brand-lime">
            La voz de la comunidad
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`bg-brand-forest p-6 rounded-3xl sticker-border-lime ${t.rotation} hover:rotate-0 transition-transform duration-300 relative`}
            >
              <Quote className="absolute top-4 right-4 w-6 h-6 text-brand-yellow opacity-40" />

              <div className="text-5xl mb-3">{t.avatar}</div>

              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-brand-yellow text-brand-yellow"
                  />
                ))}
              </div>

              <p className="font-body text-brand-cream/90 text-sm mb-4 leading-relaxed italic">
                "{t.text}"
              </p>

              <div className="pt-3 border-t-2 border-dashed border-brand-lime/30">
                <div className="font-heading font-bold text-brand-lime">
                  {t.name}
                </div>
                <div className="font-body text-xs text-brand-yellow">
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
