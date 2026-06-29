import { ShieldCheck } from "lucide-react";
import React from "react";

export const OrderSummary = ({
  items,
  totalItems,
  subtotal,
  shippingCost,
  tax,
  total,
  shippingMethod,
}) => {
  const SHIPPING_OPTIONS = {
    standard: { label: "Envío estándar", time: "3-5 días", price: 3.5 },
    express: { label: "Envío express", time: "24h", price: 7.0 },
    pickup: { label: "Recoger en tienda", time: "Hoy mismo", price: 0 },
  };

  return (
    <div className="bg-brand-deep rounded-3xl p-6 sticker-border-lime sticky top-28">
      <h2 className="font-display text-xl text-brand-lime mb-4">
        Tu pedido ({totalItems})
      </h2>

      <div className="max-h-64 overflow-y-auto space-y-3 mb-4 pb-4 border-b-2 border-dashed border-brand-lime/20">
        {items.map((item) => (
          <div key={item.productId} className="flex gap-3 items-center">
            <div className="bg-brand-lime/10 rounded-xl p-1 w-14 h-14 shrink-0 flex items-center justify-center relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-contain"
              />
              <span className="absolute top-0 -right-1 bg-brand-yellow text-brand-forest font-display text-xs w-4 h-4 rounded-full border-2 border-brand-forest flex items-center justify-center">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-heading text-brand-lime text-sm line-clamp-1">
                {item.name}
              </div>
              <div className="font-body text-xs text-brand-cream/60">
                ${item.price.toFixed(2)} c/u
              </div>
            </div>
            <div className="font-display text-brand-yellow text-sm">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 font-body text-sm pb-3 border-b-2 border-dashed border-brand-lime/20">
        <div className="flex justify-between text-brand-cream/70">
          <span>Subtotal</span>
          <span className="text-brand-cream">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-brand-cream/70">
          <span>Envío ({SHIPPING_OPTIONS[shippingMethod].label})</span>
          <span className="text-brand-cream">
            {shippingCost === 0 ? "Gratis" : `$${shippingCost.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-brand-cream/70">
          <span>IVA (16%)</span>
          <span className="text-brand-cream">${tax.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-between items-center mt-3 mb-4">
        <span className="font-heading font-bold text-brand-lime">Total</span>
        <span className="font-display text-2xl text-brand-yellow">
          ${total.toFixed(2)}
        </span>
      </div>

      <div className="bg-brand-forest rounded-xl p-3 flex items-center gap-2 text-xs font-body text-brand-cream/80">
        <ShieldCheck className="w-4 h-4 text-brand-lime shrink-0" />
        Compra protegida y pago seguro
      </div>
    </div>
  );
};
