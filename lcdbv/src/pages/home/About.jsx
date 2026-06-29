import { Leaf, Heart, Sparkles } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Hecho con amor",
    text: "Cada brownie y cookie se prepara en pequeños lotes, artesanalmente.",
  },
  {
    icon: Leaf,
    title: "Ingredientes naturales",
    text: "Seleccionamos los mejores ingredientes para un sabor auténtico.",
  },
  {
    icon: Sparkles,
    title: "Experiencia única",
    text: "Más que un postre: es un ritual, un momento, una historia que compartir.",
  },
];

const About = () => {
  return (
    <section
      id="nosotros"
      className="relative py-20 md:py-32 bg-brand-forest overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-brand-leaf/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-lime/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-brand-yellow rounded-3xl rotate-3" />
            <img
              src="https://mgx-backend-cdn.metadl.com/generate/images/242605/2026-05-06/oanezgqaafua/mascots-characters_variant_1.png"
              alt="Nuestros personajes"
              className="relative rounded-3xl sticker-border w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-brand-lime text-brand-forest font-display px-5 py-3 rounded-full border-4 border-brand-forest rotate-6">
              Desde 2022
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
              — nuestra historia —
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-brand-lime mb-6">
              La Casa que nunca duerme
            </h2>
            <p className="font-body text-brand-cream/90 text-lg mb-4 leading-relaxed">
              Todo empezó en una pequeña cocina, dos amigos, y una receta
              secreta que se fue pasando de mano en mano. Así nació{" "}
              <span className="text-brand-yellow font-semibold">
                La Casa del Brownie Verde
              </span>
              : un refugio de sabor, un punto de encuentro para los que buscan
              algo diferente.
            </p>
            <p className="font-body text-brand-cream/80 mb-8">
              Hoy somos más que una marca: somos una comunidad que celebra los
              pequeños momentos con dulces que tienen alma, carácter y una pizca
              de rebeldía.
            </p>

            <div className="space-y-4">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start">
                  <div className="bg-brand-yellow rounded-full p-3 border-2 border-brand-forest shrink-0">
                    <f.icon className="w-5 h-5 text-brand-forest" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-brand-lime text-lg">
                      {f.title}
                    </h4>
                    <p className="font-body text-brand-cream/70 text-sm">
                      {f.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
