import {
  Building,
  Calendar,
  CreditCard,
  Lock,
  Smartphone,
  Truck,
  User,
  Wallet,
} from "lucide-react";
import { Field } from "../../components/form/Field";
import { DataRow } from "../../components/DataRow";

export const PaymentStep = ({
  data,
  setData,
  acceptTerms,
  setAcceptTerms,
  personal,
  shipping,
}) => {
  const formatCardNumber = (val) =>
    val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const methods = [
    {
      id: "card",
      label: "Tarjeta de crédito/débito",
      icon: CreditCard,
      desc: "Visa, Mastercard, Amex",
    },
    {
      id: "transfer",
      label: "Transferencia bancaria",
      icon: Building,
      desc: "Pago directo desde tu banco",
    },
    {
      id: "wallet",
      label: "Billetera digital",
      icon: Smartphone,
      desc: "Apple Pay, Google Pay, Mercado Pago",
    },
  ];

  const SHIPPING_OPTIONS = {
    standard: { label: "Envío estándar", time: "3-5 días", price: 3.5 },
    express: { label: "Envío express", time: "24h", price: 7.0 },
    pickup: { label: "Recoger en tienda", time: "Hoy mismo", price: 0 },
  };

  return (
    <div className="space-y-6">
      {/* Method selection */}
      <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-brand-yellow p-3 rounded-full border-2 border-brand-forest">
            <Wallet className="w-5 h-5 text-brand-forest" />
          </div>
          <div>
            <h2 className="font-display text-2xl text-brand-lime">
              Método de pago
            </h2>
            <p className="font-body text-brand-cream/60 text-sm">
              Elige cómo quieres pagar
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {methods.map((m) => {
            const Icon = m.icon;
            const selected = data.method === m.id;
            return (
              <label
                key={m.id}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  selected
                    ? "bg-brand-forest border-brand-yellow"
                    : "bg-brand-forest/40 border-brand-lime/20 hover:border-brand-lime/50"
                }`}
              >
                <input
                  type="radio"
                  name="method"
                  value={m.id}
                  checked={selected}
                  onChange={() => setData({ ...data, method: m.id })}
                  className="sr-only"
                />
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    selected ? "border-brand-yellow" : "border-brand-lime"
                  }`}
                >
                  {selected && (
                    <div className="w-2 h-2 rounded-full bg-brand-yellow" />
                  )}
                </div>
                <Icon className="w-6 h-6 text-brand-yellow" />
                <div className="flex-1">
                  <div className="font-heading font-bold text-brand-lime">
                    {m.label}
                  </div>
                  <div className="font-body text-xs text-brand-cream/70">
                    {m.desc}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Card details */}
      {data.method === "card" && (
        <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-xl text-brand-lime">
              Datos de tu tarjeta
            </h3>
            <div className="flex items-center gap-1 text-brand-cream/60 text-xs">
              <Lock className="w-3 h-3" />
              Pago seguro SSL
            </div>
          </div>

          {/* Card preview */}
          <div className="mb-6 bg-linear-to-br from-brand-leaf to-brand-deep rounded-2xl p-6 border-2 border-brand-lime/40 relative overflow-hidden">
            <div className="absolute top-2 right-4 text-brand-lime/20 text-6xl font-display select-none">
              VERDE
            </div>
            <div className="flex justify-between items-start mb-8 relative">
              <div className="w-12 h-9 bg-brand-yellow rounded-md border-2 border-brand-forest" />
              <CreditCard className="w-8 h-8 text-brand-lime" />
            </div>
            <div className="font-display text-brand-cream text-xl tracking-widest mb-4 relative">
              {data.cardNumber || "•••• •••• •••• ••••"}
            </div>
            <div className="flex justify-between text-xs font-body relative">
              <div>
                <div className="text-brand-cream/60 uppercase">Titular</div>
                <div className="text-brand-cream font-semibold">
                  {data.cardName || "TU NOMBRE"}
                </div>
              </div>
              <div>
                <div className="text-brand-cream/60 uppercase">Vence</div>
                <div className="text-brand-cream font-semibold">
                  {data.cardExpiry || "MM/AA"}
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Field
                label="Número de tarjeta *"
                icon={<CreditCard className="w-4 h-4" />}
                value={data.cardNumber}
                onChange={(v) =>
                  setData({ ...data, cardNumber: formatCardNumber(v) })
                }
                placeholder="1234 5678 9012 3456"
              />
            </div>
            <div className="sm:col-span-2">
              <Field
                label="Nombre del titular *"
                icon={<User className="w-4 h-4" />}
                value={data.cardName}
                onChange={(v) =>
                  setData({ ...data, cardName: v.toUpperCase() })
                }
                placeholder="COMO APARECE EN LA TARJETA"
              />
            </div>
            <Field
              label="Vencimiento *"
              icon={<Calendar className="w-4 h-4" />}
              value={data.cardExpiry}
              onChange={(v) =>
                setData({ ...data, cardExpiry: formatExpiry(v) })
              }
              placeholder="MM/AA"
            />
            <Field
              label="CVC *"
              icon={<Lock className="w-4 h-4" />}
              value={data.cardCvc}
              onChange={(v) =>
                setData({ ...data, cardCvc: v.replace(/\D/g, "").slice(0, 4) })
              }
              placeholder="123"
            />
          </div>

          <label className="flex items-center gap-2 mt-4 cursor-pointer">
            <input
              type="checkbox"
              checked={data.saveCard}
              onClick={(c) => setData({ ...data, saveCard: c === true })}
              className="border-brand-lime data-[state=checked]:bg-brand-yellow data-[state=checked]:text-brand-forest data-[state=checked]:border-brand-forest"
            />
            <span className="font-body text-sm text-brand-cream/80">
              Guardar esta tarjeta para futuras compras
            </span>
          </label>
        </div>
      )}

      {data.method === "transfer" && (
        <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
          <h3 className="font-display text-xl text-brand-lime mb-4">
            Datos para la transferencia
          </h3>
          <div className="space-y-3 font-body">
            <DataRow label="Banco" value="Banco Verde" />
            <DataRow
              label="Beneficiario"
              value="La Casa del Brownie Verde S.A."
            />
            <DataRow label="CLABE" value="012 345 67890 12345 6" />
            <DataRow label="Cuenta" value="0123-4567-8901-2345" />
            <DataRow label="Referencia" value="Tu email de pedido" />
          </div>
          <div className="mt-4 bg-brand-yellow/10 border border-brand-yellow/30 rounded-xl p-3 font-body text-xs text-brand-cream/80">
            ⏳ Una vez confirmemos tu transferencia, prepararemos tu pedido.
            Suele tomar 1-2 horas hábiles.
          </div>
        </div>
      )}

      {data.method === "wallet" && (
        <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime text-center">
          <Smartphone className="w-16 h-16 text-brand-yellow mx-auto mb-4" />
          <h3 className="font-display text-xl text-brand-lime mb-2">
            Billetera digital
          </h3>
          <p className="font-body text-brand-cream/70 mb-6 max-w-md mx-auto">
            Al confirmar el pedido, te redirigiremos a tu billetera para
            completar el pago de forma segura.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            {["Apple Pay", "Google Pay", "Mercado Pago"].map((w) => (
              <div
                key={w}
                className="bg-brand-forest border-2 border-brand-lime/30 rounded-full px-4 py-2 font-heading text-sm text-brand-cream"
              >
                {w}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Review summary */}
      <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
        <h3 className="font-display text-xl text-brand-lime mb-4">
          Revisa tu información
        </h3>
        <div className="grid sm:grid-cols-2 gap-4 font-body text-sm">
          <div className="bg-brand-forest rounded-2xl p-4 border border-brand-lime/20">
            <div className="font-heading font-bold text-brand-yellow mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              Datos personales
            </div>
            <div className="text-brand-cream/90">
              {personal.firstName} {personal.lastName}
            </div>
            <div className="text-brand-cream/70 text-xs">{personal.email}</div>
            <div className="text-brand-cream/70 text-xs">{personal.phone}</div>
          </div>
          <div className="bg-brand-forest rounded-2xl p-4 border border-brand-lime/20">
            <div className="font-heading font-bold text-brand-yellow mb-2 flex items-center gap-2">
              <Truck className="w-4 h-4" />
              Envío
            </div>
            {shipping.shippingMethod === "pickup" ? (
              <div className="text-brand-cream/90">Retiro en tienda</div>
            ) : (
              <>
                <div className="text-brand-cream/90">{shipping.address}</div>
                <div className="text-brand-cream/70 text-xs">
                  {shipping.city}, {shipping.zipCode}
                </div>
              </>
            )}
            <div className="text-brand-cream/70 text-xs mt-1">
              {SHIPPING_OPTIONS[shipping.shippingMethod].label}
            </div>
          </div>
        </div>
      </div>

      {/* Terms */}
      <label className="bg-brand-deep rounded-2xl p-4 border-2 border-brand-lime/20 flex items-start gap-3 cursor-pointer hover:border-brand-lime/50 transition-colors">
        <input
          type="checkbox"
          checked={acceptTerms}
          onClick={() => setAcceptTerms(!acceptTerms)}
          className="border-brand-lime data-[state=checked]:bg-brand-yellow data-[state=checked]:text-brand-forest data-[state=checked]:border-brand-forest mt-0.5"
        />
        <span className="font-body text-sm text-brand-cream/90">
          Acepto los{" "}
          <span className="text-brand-yellow underline">
            términos y condiciones
          </span>{" "}
          y la{" "}
          <span className="text-brand-yellow underline">
            política de privacidad
          </span>{" "}
          de La Casa del Brownie Verde.
        </span>
      </label>
    </div>
  );
};
