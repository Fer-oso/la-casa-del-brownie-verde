import { Check } from "lucide-react";
import { DataRow } from "../../components/DataRow";
import { Link } from "react-router-dom";
import { getOrderById } from "../../order/orders";

export const ConfirmationStep = ({ orderId }) => {
  const order = getOrderById(orderId);
  console.log(order);
  const SHIPPING_OPTIONS = {
    standard: { label: "Envío estándar", time: "3-5 días", price: 3.5 },
    express: { label: "Envío express", time: "24h", price: 7.0 },
    pickup: { label: "Recoger en tienda", time: "Hoy mismo", price: 0 },
    owner: { label: "Tratar con vendedor", time: "a coordinar", price: 0 },
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-brand-deep rounded-3xl p-8 md:p-12 sticker-border-lime text-center">
        <div className="w-20 h-20 mx-auto bg-brand-lime rounded-full flex items-center justify-center border-4 border-brand-forest mb-6 animate-wiggle">
          <Check className="w-10 h-10 text-brand-forest" strokeWidth={3} />
        </div>

        <p className="font-script text-brand-yellow text-3xl -rotate-1 mb-2">
          — ¡gracias! —
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-brand-lime mb-4">
          Pedido confirmado
        </h1>
        <p className="font-body text-brand-cream/80 mb-2">
          Tu pedido ha sido procesado con éxito.
        </p>
        <p className="font-body text-brand-cream/60 text-sm mb-8">
          Te enviamos un email de confirmación a{" "}
          <span className="text-brand-yellow">{order.customer.email}</span>
        </p>

        <div className="bg-brand-forest rounded-2xl p-6 border-2 border-brand-yellow/40 mb-6 text-left">
          <div className="flex justify-between items-center mb-4 pb-4 border-b-2 border-dashed border-brand-lime/20">
            <div>
              <div className="font-body text-xs text-brand-cream/60 uppercase">
                Número de orden
              </div>
              <div className="font-display text-2xl text-brand-yellow">
                #{orderId}
              </div>
            </div>
            <div className="text-right">
              <div className="font-body text-xs text-brand-cream/60 uppercase">
                Total
              </div>
              <div className="font-display text-2xl text-brand-lime">
                ${order.totals.total.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="space-y-3 font-body text-sm">
            <DataRow
              label="Nombre"
              value={`${order.customer.firstName} ${order.customer.lastName}`}
            />
            <DataRow
              label="Entrega"
              value={SHIPPING_OPTIONS[order.shipping.method].label}
            />
            {order.shipping.method !== "pickup" && (
              <DataRow
                label="Dirección"
                value={`${order.shipping.address}, ${order.shipping.city}`}
              />
            )}
            <DataRow
              label="Método de pago"
              value={
                order.payment.method === "card"
                  ? `Tarjeta •••• ${order.payment.cardNumber.slice(-4)}`
                  : order.payment.method === "transfer"
                    ? "Transferencia bancaria"
                    : "Billetera digital"
              }
            />
            <DataRow
              label="Tiempo estimado"
              value={SHIPPING_OPTIONS[order.shipping.method].time}
            />
          </div>
        </div>

        <div className="bg-brand-lime/10 border border-brand-lime/30 rounded-xl p-4 mb-6 text-left">
          <p className="font-body text-sm text-brand-cream/90">
            🌿 <strong className="text-brand-yellow">¿Qué sigue?</strong>{" "}
            Recibirás un email con el detalle de tu pedido y las actualizaciones
            de envío. Si tienes alguna duda, contáctanos a{" "}
            <span className="text-brand-yellow">
              hola@casadelbrownieverde.com
            </span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/my-orders">
            <button className="bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display rounded-full sticker-border w-full sm:w-auto px-6">
              Ver mis pedidos
            </button>
          </Link>
          <Link to="/">
            <button
              variant="ghost"
              className="bg-transparent! border-2 border-brand-lime text-brand-lime hover:text-brand-yellow hover:border-brand-yellow font-heading rounded-full px-6 w-full sm:w-auto"
            >
              Volver al inicio
            </button>
          </Link>
          <button
            onClick={() => window.print()}
            variant="ghost"
            className="bg-transparent! border-2 border-brand-cream/30 text-brand-cream/70 hover:text-brand-yellow hover:border-brand-yellow font-heading rounded-full px-6"
          >
            Imprimir
          </button>
        </div>
      </div>
    </div>
  );
};
