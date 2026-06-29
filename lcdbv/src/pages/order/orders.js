const STORAGE_KEY = "brownie-verde-orders";

export const getOrders = () => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveOrders = (orders) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    /* noop */
  }
};

export const addOrder = (order) => {
  const all = getOrders();
  all.unshift(order);
  saveOrders(all);
};

export const getOrderById = (id) => {
  return getOrders().find((o) => o.id === id);
};

export const cancelOrder = (id) => {
  const all = getOrders().map((o) =>
    o.id === id ? { ...o, status: "cancelled" } : o,
  );
  saveOrders(all);
};

export const STATUS_META = {
  pending: {
    label: "Pendiente",
    color: "bg-brand-yellow text-brand-forest",
    emoji: "⏳",
  },
  preparing: {
    label: "En preparación",
    color: "bg-brand-leaf text-brand-cream",
    emoji: "🍫",
  },
  shipped: {
    label: "En camino",
    color: "bg-brand-lime text-brand-forest",
    emoji: "🚚",
  },
  delivered: {
    label: "Entregado",
    color: "bg-brand-lime text-brand-forest",
    emoji: "✅",
  },
  cancelled: {
    label: "Cancelado",
    color: "bg-brand-red text-brand-cream",
    emoji: "❌",
  },
};
