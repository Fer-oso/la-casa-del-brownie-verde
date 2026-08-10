import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  Search,
  ShoppingBag,
  ChevronRight,
  Calendar,
} from "lucide-react";
import { getOrders, STATUS_META } from "./orders";

const StatusBadge = ({ status }) => {
  const meta = STATUS_META[status];
  return (
    <span
      className={`${meta.color} font-display text-xs px-3 py-1 rounded-full border-2 border-brand-forest inline-flex items-center gap-1`}
    >
      <span>{meta.emoji}</span>
      {meta.label}
    </span>
  );
};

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

const MyOrdersPage = () => {
  const [orders] = useState(getOrders());
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        search === "" ||
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.items.some((i) =>
          i.name.toLowerCase().includes(search.toLowerCase()),
        );
      const matchStatus = statusFilter === "all" || o.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [orders, search, statusFilter]);

  const totalSpent = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totals.total, 0);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-brand-forest text-brand-cream">
        <div className="container mx-auto px-4 pt-32 pb-20">
          <div className="max-w-md mx-auto text-center bg-brand-deep rounded-3xl p-12 sticker-border-lime">
            <img
              src="images/cogollin-control-orders.png"
              width="350"
              className="mb-6 "
            />

            <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-2">
              — todavía no —
            </p>
            <h1 className="font-display text-4xl text-brand-lime mb-4">
              Aún no tienes pedidos
            </h1>
            <p className="font-body text-brand-cream/70 mb-8">
              Cuando hagas tu primera compra, aparecerá aquí. ¡Vamos a estrenar
              tu historial! 🍫
            </p>
            <Link to="/">
              <button className="bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display px-8 py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Hacer mi primer pedido
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
        <div className="flex items-center gap-2 mb-6 font-body text-sm">
          <Link
            to="/"
            className="text-brand-lime hover:text-brand-yellow transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>
        </div>

        {/* Header + stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-2">
            <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-1">
              — tu historial —
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-brand-lime">
              Mis Pedidos
            </h1>
            <p className="font-body text-brand-cream/70 mt-2">
              Aquí encuentras todos los pedidos que has hecho con nosotros 🌿
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-brand-deep rounded-2xl p-4 sticker-border-lime text-center">
              <Package className="w-6 h-6 text-brand-yellow mx-auto mb-1" />
              <div className="font-display text-2xl text-brand-lime">
                {orders.length}
              </div>
              <div className="font-body text-xs text-brand-cream/70">
                {orders.length === 1 ? "pedido" : "pedidos"}
              </div>
            </div>
            <div className="bg-brand-deep rounded-2xl p-4 sticker-border-lime text-center">
              <ShoppingBag className="w-6 h-6 text-brand-yellow mx-auto mb-1" />
              <div className="font-display text-2xl text-brand-lime">
                ${totalSpent.toFixed(0)}
              </div>
              <div className="font-body text-xs text-brand-cream/70">
                gastado
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-brand-deep rounded-3xl p-4 sticker-border-lime mb-6 grid md:grid-cols-3 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-brand-cream/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Busca por # de orden o producto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex h-10 w-full px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl pl-9 focus:border-brand-yellow"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="flex h-10 w-full items-center justify-between  focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2  [&>span]:line-clamp-1 bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl focus:border-brand-yellow px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm "
          >
            <option value="all">Todos los estados</option>
            <option value="pending">⏳ Pendiente</option>
            <option value="preparing">🍫 En preparación</option>
            <option value="shipped">🚚 En camino</option>
            <option value="delivered">✅ Entregado</option>
            <option value="cancelled">❌ Cancelado</option>
          </select>
        </div>

        {/* Orders list */}
        {filtered.length === 0 ? (
          <div className="bg-brand-deep rounded-3xl p-10 text-center sticker-border-lime">
            <Search className="w-12 h-12 text-brand-cream/40 mx-auto mb-3" />
            <p className="font-heading text-brand-lime text-lg mb-1">
              No encontramos pedidos
            </p>
            <p className="font-body text-brand-cream/60 text-sm">
              Prueba con otros filtros o búsqueda
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => {
              const itemsCount = order.items.reduce(
                (sum, i) => sum + i.quantity,
                0,
              );
              return (
                <Link
                  key={order.id}
                  to={`/my-orders/${order.id}/details`}
                  className="block bg-brand-deep rounded-3xl p-5 sticker-border-lime hover:-translate-y-1 transition-transform group"
                >
                  <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                    <div>
                      <div className="font-body text-xs text-brand-cream/60 uppercase">
                        Orden
                      </div>
                      <div className="font-display text-xl text-brand-yellow">
                        #{order.id}
                      </div>
                      <div className="font-body text-xs text-brand-cream/60 flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(order.createdAt)}
                      </div>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>

                  {/* Items preview */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex -shrink-0 gap-1">
                      {order.items.slice(0, 4).map((item) => (
                        <div
                          key={item.id}
                          className="w-12 h-12 border-brand-deep  flex items-center justify-center"
                        >
                          <img
                            src={item.images[0].downloadUrl}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                      {order.items.length > 4 && (
                        <div className="w-12 h-12 bg-brand-forest rounded-full border-2 border-brand-deep flex items-center justify-center font-display text-brand-yellow text-xs">
                          +{order.items.length - 4}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-heading text-brand-lime text-sm line-clamp-1">
                        {order.items
                          .map((i) => i.name + " " + "x " + i.quantity)
                          .join(", ")}
                      </div>
                      <div className="font-body text-xs text-brand-cream/60">
                        {itemsCount}{" "}
                        {itemsCount === 1 ? "producto" : "productos"}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t-2 border-dashed border-brand-lime/20">
                    <div>
                      <div className="font-body text-xs text-brand-cream/60">
                        Total
                      </div>
                      <div className="font-display text-2xl text-brand-yellow">
                        ${order.totals.total.toFixed(2)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 font-heading text-brand-lime group-hover:text-brand-yellow transition-colors">
                      Ver detalle
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default MyOrdersPage;
