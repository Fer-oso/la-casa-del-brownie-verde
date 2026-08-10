import { Building, MapPin, Truck } from "lucide-react";
import { Field } from "../../components/form/Field";

export const ShippingStep = ({ data, setData }) => {
  const SHIPPING_OPTIONS = {
    // standard: { label: "Envío estándar", time: "3-5 días", price: 3.5 },
    // express: { label: "Envío express", time: "24h", price: 7.0 },
    // pickup: { label: "Recoger en tienda", time: "Hoy mismo", price: 0 },
    owner: { label: "Tratar con vendedor", time: "a corordinar", price: 0 },
  };

  return (
    <div className="space-y-6">
      {/* Shipping method */}
      <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-brand-yellow p-3 rounded-full border-2 border-brand-forest">
            <Truck className="w-5 h-5 text-brand-forest" />
          </div>
          <div>
            <h2 className="font-display text-2xl text-brand-lime">
              Método de envío
            </h2>
            <p className="font-body text-brand-cream/60 text-sm">
              Elige cómo quieres recibir tu pedido
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {Object.keys(SHIPPING_OPTIONS).map((key) => {
            const opt = SHIPPING_OPTIONS[key];
            const selected = data.shippingMethod === key;
            return (
              <label
                key={key}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  selected
                    ? "bg-brand-forest border-brand-yellow"
                    : "bg-brand-forest/40 border-brand-lime/20 hover:border-brand-lime/50"
                }`}
              >
                <input
                  type="radio"
                  name="shippingMethod"
                  value={key}
                  checked={selected}
                  onChange={() => setData({ ...data, shippingMethod: key })}
                  className="sr-only"
                />
                {/* Círculo visual custom */}
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    selected ? "border-brand-yellow" : "border-brand-lime"
                  }`}
                >
                  {selected && (
                    <div className="w-2 h-2 rounded-full bg-brand-yellow" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-heading font-bold text-brand-lime">
                    {opt.label}
                  </div>
                  <div className="font-body text-xs text-brand-cream/70">
                    {opt.time}
                  </div>
                </div>
                <div className="font-display text-brand-yellow">
                  {opt.price === 0 ? "A coordinar" : `$${opt.price.toFixed(2)}`}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Address */}
      {data.shippingMethod !== "pickup" && (
        <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-brand-yellow p-3 rounded-full border-2 border-brand-forest">
              <MapPin className="w-5 h-5 text-brand-forest" />
            </div>
            <div>
              <h2 className="font-display text-2xl text-brand-lime">
                Dirección de envío
              </h2>
              <p className="font-body text-brand-cream/60 text-sm">
                ¿Dónde llevamos tus brownies?
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Field
                label="Dirección *"
                icon={<MapPin className="w-4 h-4" />}
                value={data.address}
                onChange={(v) => setData({ ...data, address: v })}
                placeholder="Calle, número, depto / interior"
              />
            </div>
            <Field
              label="Ciudad *"
              icon={<Building className="w-4 h-4" />}
              value={data.city}
              onChange={(v) => setData({ ...data, city: v })}
              placeholder="Ciudad"
            />
            <div>
              <label className="font-heading text-brand-lime text-sm">
                Estado / Región *
              </label>
              <select
                value={data.state}
                onChange={(v) => setData({ ...data, state: v })}
                className="flex h-10 w-full items-center justify-between px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&amp;&gt;span]:line-clamp-1 bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl mt-1 focus:border-brand-yellow"
              >
                <option value="" disabled>
                  Selecciona
                </option>

                <option value="cdmx">Ciudad de México</option>
                <option value="jalisco">Jalisco</option>
                <option value="nuevo-leon">Nuevo León</option>
                <option value="puebla">Puebla</option>
                <option value="guanajuato">Guanajuato</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <Field
              label="Código postal *"
              value={data.zipCode}
              onChange={(v) => setData({ ...data, zipCode: v })}
              placeholder="00000"
            />
            <div className="sm:col-span-2">
              <label className="font-heading text-brand-lime text-sm">
                Notas para el repartidor (opcional)
              </label>
              <textarea
                value={data.notes}
                onChange={(e) => setData({ ...data, notes: e.target.value })}
                placeholder="Ej: Tocar el timbre del piso 3, dejar con el portero..."
                rows={3}
                className="flex min-h-20 w-full px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl mt-1 focus:border-brand-yellow resize-none"
              />
            </div>
          </div>
        </div>
      )}

      {data.shippingMethod === "pickup" && (
        <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5 text-brand-yellow" />
            <h3 className="font-display text-xl text-brand-lime">
              Dirección de la tienda
            </h3>
          </div>
          <div className="font-body text-brand-cream space-y-2">
            <p className="font-semibold">La Casa del Brownie Verde</p>
            <p className="text-brand-cream/80">Av. Verde 420, Ciudad Brownie</p>
            <p className="text-brand-cream/80">Lun-Dom · 11:00 - 23:00</p>
            <p className="text-brand-yellow text-sm mt-3">
              Te avisaremos cuando tu pedido esté listo 🌿
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
