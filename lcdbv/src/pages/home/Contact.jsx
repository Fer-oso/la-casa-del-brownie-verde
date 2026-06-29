import { useState } from "react";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {
  FaInstagram,
  FaTelegram,
  FaTelegramPlane,
  FaWhatsapp,
} from "react-icons/fa";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Completa todos los campos, porfa 🌿");
      return;
    }
    toast.success("¡Pedido enviado! 🍫", {
      description:
        "Te contactamos en menos de 24h. Gracias por elegir La Casa.",
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <section
        id="contacto"
        className="py-20 md:py-32 bg-brand-forest relative overflow-hidden"
      >
        <div className="absolute top-10 right-10 w-40 h-40 bg-brand-yellow/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-60 h-60 bg-brand-lime/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <p className="font-script text-brand-yellow text-3xl md:text-4xl -rotate-1 mb-2">
              — hablemos —
            </p>
            <h2 className="font-display text-4xl md:text-6xl text-brand-lime mb-4">
              Haz tu pedido
            </h2>
            <p className="font-body text-brand-cream/80 max-w-xl mx-auto">
              Cuéntanos qué buscas y te preparamos algo especial. Entregas
              locales y envíos nacionales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-brand-deep p-8 rounded-3xl sticker-border-lime space-y-4"
            >
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-heading text-brand-lime"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  placeholder="Tu nombre"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl mt-1 focus:border-brand-yellow flex h-10 w-full px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-heading text-brand-lime"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl mt-1 focus:border-brand-yellow flex h-10 w-full px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-heading text-brand-lime"
                >
                  Tu pedido
                </label>
                <textarea
                  id="message"
                  placeholder="Qué se te antoja? ..."
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="flex min-h-20 w-full px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl mt-1 focus:border-brand-yellow resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 w-full bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display text-lg py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                Enviar pedido 🌿
              </button>
            </form>

            {/* Info */}
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Ubicación",
                  value: "Av. Verde 420, Ciudad Brownie",
                },
                { icon: Phone, label: "Teléfono", value: "+52 555 420 6969" },
                {
                  icon: Mail,
                  label: "Email",
                  value: "hola@casadelbrownieverde.com",
                },
                {
                  icon: Clock,
                  label: "Horario",
                  value: "Todos los días · 11:00 - 23:00",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-brand-deep/70 backdrop-blur-sm p-5 rounded-2xl border-2 border-brand-lime/20 flex gap-4 items-center hover:border-brand-yellow transition-colors"
                >
                  <div className="bg-brand-yellow p-3 rounded-full border-2 border-brand-forest shrink-0">
                    <item.icon className="w-5 h-5 text-brand-forest" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-brand-lime text-sm">
                      {item.label}
                    </div>
                    <div className="font-body text-brand-cream text-base">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-brand-lime text-brand-forest p-5 rounded-2xl border-2 border-brand-forest">
                <div className="font-display text-xl mb-2">📦 Envíos</div>
                <div className="font-body text-sm">
                  Entrega local en 24h · Envíos nacionales 2-5 días · Packs a
                  partir de $18
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
