import { useState } from "react";
import {
  Link,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Check,
  CreditCard,
  Mail,
  MapPin,
  Package,
  Phone,
  Printer,
  ShoppingBag,
  Truck,
  User,
  XCircle,
} from "lucide-react";

import { toast } from "sonner";
import { cancelOrder, getOrderById, STATUS_META } from "./orders";

import { useCart } from "../../hooks/shoppingCart/cartContext";

const STATUS_TIMELINE = ["pending", "preparing", "shipped", "delivered"];

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

const OrderDetailsPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { addProductToCart, openDrawer } = useCart();
  const [order, setOrder] = useState(() =>
    orderId ? getOrderById(orderId) : undefined,
  );
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const products = useOutletContext();

  if (!order) {
    return (
      <div className="min-h-screen bg-brand-forest text-brand-cream">
        <div className="container mx-auto px-4 pt-32 pb-20">
          <div className="max-w-md mx-auto text-center bg-brand-deep rounded-3xl p-12 sticker-border-lime">
            <div className=" mb-6">
              <img
                src="/images/order-not-found.png"
                alt="Pedido no encontrado"
              />
            </div>
            <h1 className="font-display text-3xl text-brand-lime mb-4">
              Pedido no encontrado
            </h1>
            <p className="font-body text-brand-cream/70 mb-6">
              No pudimos encontrar este pedido en tu historial.
            </p>
            <button
              onClick={() => navigate("/my-orders")}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display rounded-full sticker-border"
            >
              Ver mis pedidos
            </button>
          </div>
        </div>
      </div>
    );
  }

  const meta = STATUS_META[order.status];
  const isCancelled = order.status === "cancelled";
  const currentStepIndex = STATUS_TIMELINE.indexOf(order.status);

  const handleCancel = () => {
    cancelOrder(order.id);
    setOrder({ ...order, status: "cancelled" });
    toast.success("Pedido cancelado", {
      description: "Tu pedido ha sido cancelado correctamente",
    });
  };

  const handleReorder = () => {
    let added = 0;
    order.items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (product) {
        addProductToCart(product);
        added++;
      }
    });
    if (added > 0) {
      toast.success(
        `${added} ${added === 1 ? "producto añadido" : "productos añadidos"} al carrito 🛒`,
        {
          action: { label: "Ver carrito", onClick: () => openDrawer() },
        },
      );
    } else {
      toast.error("No pudimos volver a añadir estos productos");
    }
  };

  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream">
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
        <div className="flex items-center gap-2 mb-6 font-body text-sm">
          <Link
            to="/my-orders"
            className="text-brand-lime hover:text-brand-yellow transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a mis pedidos
          </Link>
        </div>

        <div className="flex flex-wrap justify-between items-start gap-4 mb-10">
          <div>
            <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-1">
              — orden —
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-brand-lime">
              #{order.id}
            </h1>
            <div className="font-body text-sm text-brand-cream/70 flex items-center gap-1 mt-2">
              <Calendar className="w-4 h-4" />
              {formatDate(order.createdAt)}
            </div>
          </div>
          <span
            className={`${meta.color} font-display text-sm px-4 py-2 rounded-full border-2 border-brand-forest inline-flex items-center gap-2`}
          >
            <span>{meta.emoji}</span>
            {meta.label}
          </span>
        </div>

        {/* Header */}
        <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime mb-6">
          {/* Timeline */}
          {!isCancelled && (
            <div className="mt-8">
              <div className="flex items-center justify-between">
                {STATUS_TIMELINE.map((s, idx) => {
                  const stepMeta = STATUS_META[s];
                  const isDone = idx <= currentStepIndex;
                  const isActive = idx === currentStepIndex;
                  return (
                    <div key={s} className="flex-1 flex items-center">
                      <div className="flex flex-col items-center flex-1">
                        <div
                          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all text-base ${
                            isActive
                              ? "bg-brand-yellow border-brand-forest text-brand-forest scale-110"
                              : isDone
                                ? "bg-brand-lime border-brand-forest text-brand-forest"
                                : "bg-brand-forest border-brand-lime/30 text-brand-cream/40"
                          }`}
                        >
                          {isDone && !isActive ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <span>{stepMeta.emoji}</span>
                          )}
                        </div>
                        <span
                          className={`mt-2 font-heading text-[10px] md:text-xs text-center ${
                            isActive
                              ? "text-brand-yellow font-bold"
                              : isDone
                                ? "text-brand-lime"
                                : "text-brand-cream/40"
                          }`}
                        >
                          {stepMeta.label}
                        </span>
                      </div>
                      {idx < STATUS_TIMELINE.length - 1 && (
                        <div
                          className={`h-1 flex-1 mx-1 rounded-full ${
                            idx < currentStepIndex
                              ? "bg-brand-lime"
                              : "bg-brand-forest"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="font-body text-xs text-brand-cream/60 text-center mt-4">
                Tiempo estimado de entrega:{" "}
                <span className="text-brand-yellow font-semibold">
                  {order.shipping.estimatedTime}
                </span>
              </p>
            </div>
          )}

          {isCancelled && (
            <div className="mt-6 bg-brand-red/10 border border-brand-red/40 rounded-xl p-4 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <div className="font-heading font-bold text-brand-cream">
                  Pedido cancelado
                </div>
                <div className="font-body text-sm text-brand-cream/70">
                  Este pedido fue cancelado y no será procesado.
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items + info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Items */}
            <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
              <div className="flex items-center gap-3 mb-5">
                <Package className="w-5 h-5 text-brand-yellow" />
                <h2 className="font-display text-xl text-brand-lime">
                  Productos ({order.items.length})
                </h2>
              </div>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-4 items-center bg-brand-forest rounded-2xl p-3 border border-brand-lime/20"
                  >
                    <Link
                      to={`/producto/${item.name}`}
                      className="bg-brand-lime/10 rounded-xl p-2 w-16 h-16 shrink-0 flex items-center justify-center"
                    >
                      <img
                        src={item.images[0].downloadUrl}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/producto/${item.name}`}
                        className="font-heading font-bold text-brand-lime hover:text-brand-yellow transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <div className="font-body text-xs text-brand-cream/60">
                        ${item.price.toFixed(2)} × {item.quantity}
                      </div>
                    </div>
                    <div className="font-display text-brand-yellow">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer + shipping */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-brand-deep rounded-3xl p-6 sticker-border-lime">
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-5 h-5 text-brand-yellow" />
                  <h3 className="font-display text-lg text-brand-lime">
                    Cliente
                  </h3>
                </div>
                <div className="font-body text-sm space-y-2">
                  <div className="text-brand-cream font-semibold">
                    {order.customer.firstName} {order.customer.lastName}
                  </div>
                  <div className="text-brand-cream/70 flex items-center gap-2 break-all">
                    <Mail className="w-4 h-4 shrink-0" />
                    {order.customer.email}
                  </div>
                  <div className="text-brand-cream/70 flex items-center gap-2">
                    <Phone className="w-4 h-4 shrink-0" />
                    {order.customer.phone}
                  </div>
                  {order.customer.documentId && (
                    <div className="text-brand-cream/70 text-xs">
                      ID: {order.customer.documentId}
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-brand-deep rounded-3xl p-6 sticker-border-lime">
                <div className="flex items-center gap-2 mb-4">
                  <Truck className="w-5 h-5 text-brand-yellow" />
                  <h3 className="font-display text-lg text-brand-lime">
                    Envío
                  </h3>
                </div>
                <div className="font-body text-sm space-y-2">
                  <div className="text-brand-cream font-semibold">
                    {order.shipping.methodLabel}
                  </div>
                  <div className="text-brand-cream/70 text-xs">
                    {order.shipping.estimatedTime}
                  </div>
                  {order.shipping.method !== "pickup" &&
                    order.shipping.address && (
                      <div className="text-brand-cream/80 flex items-start gap-2 pt-2 border-t border-dashed border-brand-lime/20">
                        <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-brand-yellow" />
                        <div>
                          <div>{order.shipping.address}</div>
                          <div className="text-xs text-brand-cream/60">
                            {order.shipping.city}, {order.shipping.zipCode}
                          </div>
                        </div>
                      </div>
                    )}
                  {order.shipping.notes && (
                    <div className="text-brand-cream/60 text-xs italic pt-2 border-t border-dashed border-brand-lime/20">
                      “{order.shipping.notes}”
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-brand-deep rounded-3xl p-6 sticker-border-lime">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-5 h-5 text-brand-yellow" />
                <h3 className="font-display text-lg text-brand-lime">
                  Método de pago
                </h3>
              </div>
              <div className="font-body text-sm">
                <div className="text-brand-cream font-semibold">
                  {order.payment.methodLabel}
                </div>
                {order.payment.cardLast4 && (
                  <div className="text-brand-cream/70 text-xs mt-1">
                    Terminada en •••• {order.payment.cardLast4}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Summary sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-brand-deep rounded-3xl p-6 sticker-border-lime sticky top-28 space-y-4">
              <h3 className="font-display text-xl text-brand-lime">
                Resumen del pedido
              </h3>

              <div className="space-y-2 font-body text-sm pb-3 border-b-2 border-dashed border-brand-lime/20">
                <div className="flex justify-between text-brand-cream/70">
                  <span>Subtotal</span>
                  <span className="text-brand-cream">
                    ${order.totals.total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-brand-cream/70">
                  <span>Envío</span>
                  <span className="text-brand-cream">
                    A coordinar con vendedor
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-heading font-bold text-brand-lime">
                  Total
                </span>
                <span className="font-display text-2xl text-brand-yellow">
                  ${order.totals.total.toFixed(2)}
                </span>
              </div>

              <div className="space-y-2 pt-3">
                <button
                  onClick={handleReorder}
                  className="inline-flex items-center w-full justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display text-lg px-8 py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Volver a pedir
                </button>

                <button
                  onClick={() => window.print()}
                  variant="ghost"
                  className="w-full bg-transparent! border-2 border-brand-lime text-brand-lime hover:text-brand-yellow hover:border-brand-yellow font-heading rounded-full inline-flex items-center  justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10  hover:bg-yellow-400  text-lg px-8 py-6  sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Imprimir comprobante
                </button>

                {!isCancelled && order.status === "pending" && (
                  <>
                    {/* Trigger */}
                    <button
                      onClick={() => setShowCancelDialog(true)}
                      className="w-full bg-transparent text-brand-red hover:text-brand-red hover:bg-brand-red/10 font-heading rounded-full inline-flex items-center  justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10   text-lg px-8 py-6  sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Cancelar pedido
                    </button>

                    {/* Modal */}
                    {showCancelDialog && (
                      <div className="fixed inset-0 z-50 flex items-center justify-center">
                        {/* Backdrop */}
                        <div
                          className="absolute inset-0 bg-black/60"
                          onClick={() => setShowCancelDialog(false)}
                        />
                        {/* Content */}
                        <div className="relative z-10 bg-brand-deep border-2 border-brand-lime/30 text-brand-cream rounded-2xl p-6 max-w-md w-full mx-4">
                          {/* Header */}
                          <h2 className="font-display text-2xl text-brand-lime mb-2">
                            ¿Cancelar este pedido?
                          </h2>
                          <p className="font-body text-brand-cream/70 mb-6">
                            Esta acción no se puede deshacer. El pedido #
                            {order.id} será marcado como cancelado.
                          </p>
                          {/* Footer */}
                          <div className="flex gap-3 justify-end">
                            <button
                              onClick={() => setShowCancelDialog(false)}
                              className="bg-brand-forest border-2 border-brand-lime/30 text-brand-cream hover:bg-brand-forest/80 hover:text-brand-yellow rounded-full px-4 py-2"
                            >
                              Volver
                            </button>
                            <button
                              onClick={() => {
                                handleCancel();
                                setShowCancelDialog(false);
                              }}
                              className="bg-brand-red hover:bg-red-700 text-brand-cream font-heading rounded-full px-4 py-2"
                            >
                              Sí, cancelar
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
