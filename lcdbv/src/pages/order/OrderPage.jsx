import { CheckCircle, Package, Home, ClipboardList } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const PAYMENT_LABELS = {
  card: "Tarjeta",
  transfer: "Transferencia bancaria",
  cash: "Efectivo contra entrega",
};

export default function OrderPage() {
  const { orderId } = useParams();
  const orders = JSON.parse(
    localStorage.getItem("brownie-verde-orders") || "[]",
  );

  console.log(orders);
  const order = orders.find((o) => o.id === orderId);
  console.log(order);
  return (
    <div className="min-h-screen bg-brand-forest bg-smoke-texture flex flex-col items-center justify-center px-4 py-16">
      {/* Animated check */}
      <div className="relative mb-8">
        <div className="w-28 h-28 rounded-full bg-brand-lime/20 border-4 border-brand-lime flex items-center justify-center animate-float">
          <CheckCircle className="w-14 h-14 text-brand-lime" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-yellow flex items-center justify-center text-brand-forest font-bold text-lg animate-wiggle">
          !
        </div>
      </div>

      <h1 className="font-display text-4xl sm:text-5xl text-brand-lime text-center mb-2 text-stroke-dark">
        PEDIDO CONFIRMADO
      </h1>
      <p className="text-brand-cream/70 text-center mb-2 font-body">
        Gracias por tu compra. Pronto recibiras tu pedido.
      </p>

      <div className="mt-4 mb-8 bg-brand-deep/80 border-2 border-brand-lime/40 rounded-2xl px-8 py-4 inline-block">
        <p className="text-xs text-brand-lime/60 uppercase tracking-widest font-body mb-1">
          Numero de pedido
        </p>
        <p className="font-display text-2xl text-brand-yellow tracking-wider">
          {orderId}
        </p>
      </div>

      {order && (
        <div className="w-full max-w-lg space-y-4">
          {/* Items */}
          <div className="bg-brand-deep/60 border border-brand-leaf/30 rounded-2xl p-6 shadow-xl">
            <h3 className="font-heading text-xl text-brand-lime mb-4 flex items-center gap-2">
              <Package className="w-5 h-5" /> Productos
            </h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover border border-brand-leaf/20 shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-brand-cream truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-brand-lime/50">
                      x{item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-brand-lime">
                    ${(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-brand-leaf/20 pt-3 mt-4 flex justify-between font-bold text-brand-lime text-lg">
              <span>Total</span>
              <span>${order.totals.total.toLocaleString()}</span>
            </div>
          </div>

          {/* Details */}
          <div className="bg-brand-deep/60 border border-brand-leaf/30 rounded-2xl p-6 shadow-xl">
            <h3 className="font-heading text-xl text-brand-lime mb-4 flex items-center gap-2">
              <ClipboardList className="w-5 h-5" /> Detalles del pedido
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-brand-cream/60">Destinatario</span>
                <span className="text-brand-cream font-medium">
                  {order.customer.firstName} {order.customer.lastName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-cream/60">Telefono</span>
                <span className="text-brand-cream font-medium">
                  {order.customer.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-cream/60">Email</span>
                <span className="text-brand-cream font-medium">
                  {order.customer.email}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-brand-cream/60 shrink-0">Direccion</span>
                <span className="text-brand-cream font-medium text-right">
                  {order.shipping.address}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-cream/60">Metodo de pago</span>
                <span className="text-brand-lime font-semibold">
                  {PAYMENT_LABELS["transfer"]}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link to={"/"} className="btn-primary-lg">
          <Home className="w-5 h-5" /> Volver al inicio
        </Link>
      </div>

      <style>{`
        .btn-primary-lg {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: #d1e99d;
          color: #043212;
          font-family: 'Fredoka', sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          padding: 0.85rem 2rem;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 4px 4px 0 #043212;
        }
        .btn-primary-lg:hover {
          background: #fff8e7;
          transform: translateY(-2px);
          box-shadow: 6px 6px 0 #043212;
        }
      `}</style>
    </div>
  );
}
