import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Truck,
  User,
  Wallet,
  Smartphone,
  Calendar,
  Building,
  Mail,
  Phone,
} from "lucide-react";

import { toast } from "sonner";
import { addOrder } from "../order/orders";
import { useCart } from "../../hooks/shoppingCart/cartContext";
import { ShoppingCartEmpty } from "./components/ShoppingCartEmpty";
import { Field } from "../components/form/Field";
import { PersonalForm } from "./components/PersonalForm";
import { ShippingStep } from "./components/ShippingStep";
import { PaymentStep } from "./components/PaymentStep";
import { DataRow } from "../components/DataRow";
import { ConfirmationStep } from "./components/ConfirmationStep";
import { OrderSummary } from "./components/OrderSummary";
import { Stepper } from "./components/Stepper";

const SHIPPING_OPTIONS = {
  standard: { label: "Envío estándar", time: "3-5 días", price: 3.5 },
  express: { label: "Envío express", time: "24h", price: 7.0 },
  pickup: { label: "Recoger en tienda", time: "Hoy mismo", price: 0 },
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, totalItems, clearCart } = useCart();

  console.log(items);

  const [step, setStep] = useState(1);
  const [orderId] = useState(
    `BV-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
  );

  const [personal, setPersonal] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    documentId: "",
  });

  const [shipping, setShipping] = useState({
    address: "",
    city: "",
    state: "",
    zipCode: "",
    notes: "",
    shippingMethod: "standard",
  });

  const [payment, setPayment] = useState({
    method: "card",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvc: "",
    saveCard: false,
  });

  const [acceptTerms, setAcceptTerms] = useState(false);

  const shippingCost = SHIPPING_OPTIONS[shipping.shippingMethod].price;
  const tax = subtotal * 0.16;
  const total = subtotal + shippingCost + tax;

  const validateStep = (s) => {
    if (s === 1) {
      if (
        !personal.firstName ||
        !personal.lastName ||
        !personal.email ||
        !personal.phone
      ) {
        toast.error("Completa todos los campos obligatorios");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email)) {
        toast.error("Email no válido");
        return false;
      }
    }
    if (s === 2) {
      if (shipping.shippingMethod !== "pickup") {
        if (!shipping.address || !shipping.city || !shipping.zipCode) {
          toast.error("Completa la dirección de envío");
          return false;
        }
      }
    }
    if (s === 3) {
      if (payment.method === "card") {
        if (
          !payment.cardNumber ||
          !payment.cardName ||
          !payment.cardExpiry ||
          !payment.cardCvc
        ) {
          toast.error("Completa los datos de la tarjeta");
          return false;
        }
        if (payment.cardNumber.replace(/\s/g, "").length < 16) {
          toast.error("Número de tarjeta no válido");
          return false;
        }
      }
      if (!acceptTerms) {
        toast.error("Debes aceptar los términos y condiciones");
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (!validateStep(step)) return;
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (step === 3) {
      // Place order — persist to localStorage
      const opt = SHIPPING_OPTIONS[shipping.shippingMethod];
      const order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        status: "pending",
        items: items,
        customer: {
          firstName: personal.firstName,
          lastName: personal.lastName,
          email: personal.email,
          phone: personal.phone,
          documentId: personal.documentId,
        },
        shipping: {
          method: shipping.shippingMethod,
          methodLabel: opt.label,
          estimatedTime: opt.time,
          address: shipping.address || undefined,
          city: shipping.city || undefined,
          state: shipping.state || undefined,
          zipCode: shipping.zipCode || undefined,
          notes: shipping.notes || undefined,
        },
        payment: {
          method: payment.method,
          methodLabel:
            payment.method === "card"
              ? "Tarjeta de crédito/débito"
              : payment.method === "transfer"
                ? "Transferencia bancaria"
                : "Billetera digital",
          cardLast4:
            payment.method === "card"
              ? payment.cardNumber.replace(/\s/g, "").slice(-4)
              : undefined,
        },
        totals: {
          subtotal,
          shipping: shippingCost,
          tax,
          total,
        },
      };
      addOrder(order);

      toast.success("¡Pedido confirmado! 🎉", {
        description: `Tu orden #${orderId} ha sido procesada`,
      });
      setStep(4);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prev = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Empty cart guard
  if (items.length === 0 && step !== 4) return <ShoppingCartEmpty />;

  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream">
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 pt-28 pb-16 relative z-10">
        {step !== 4 && (
          <>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-6 font-body text-sm">
              <Link
                to="/carrito"
                className="text-brand-lime hover:text-brand-yellow transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al carrito
              </Link>
            </div>

            <div className="mb-10">
              <p className="font-script text-brand-yellow text-2xl -rotate-1 mb-1">
                — un paso más —
              </p>
              <h1 className="font-display text-4xl md:text-5xl text-brand-lime">
                Checkout
              </h1>
            </div>

            {/* Stepper */}
            <Stepper currentStep={step} />
          </>
        )}

        <div
          className={`grid ${step === 4 ? "" : "lg:grid-cols-3"} gap-8 mt-8`}
        >
          {/* Form area */}
          <div className={step === 4 ? "" : "lg:col-span-2"}>
            {step === 1 && (
              <PersonalForm data={personal} setData={setPersonal} />
            )}
            {step === 2 && (
              <ShippingStep data={shipping} setData={setShipping} />
            )}
            {step === 3 && (
              <PaymentStep
                data={payment}
                setData={setPayment}
                acceptTerms={acceptTerms}
                setAcceptTerms={setAcceptTerms}
                personal={personal}
                shipping={shipping}
              />
            )}
            {step === 4 && (
              <ConfirmationStep
                orderId={orderId}
                personal={personal}
                shipping={shipping}
                payment={payment}
                total={total}
              />
            )}

            {/* Navigation buttons */}
            {step !== 4 && (
              <div className="flex justify-between gap-3 mt-8">
                <button
                  onClick={prev}
                  disabled={step === 1}
                  variant="ghost"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 text-brand-cream hover:text-brand-yellow hover:bg-brand-deep/60 rounded-full disabled:opacity-30 "
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Atrás
                </button>
                <button
                  onClick={next}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 bg-brand-yellow hover:bg-yellow-400 text-brand-forest font-display text-lg px-8 py-6 rounded-full sticker-border hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                >
                  {step === 3 ? (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Pagar ${total.toFixed(2)}
                    </>
                  ) : (
                    <>
                      Continuar
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          {step !== 4 && (
            <div className="lg:col-span-1">
              <OrderSummary
                items={items}
                totalItems={totalItems}
                subtotal={subtotal}
                shippingCost={shippingCost}
                tax={tax}
                total={total}
                shippingMethod={shipping.shippingMethod}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------- Stepper ---------- */

/* ---------- Step 1: Personal ---------- */

/* ---------- Step 2: Shipping ---------- */

/* ---------- Step 3: Payment ---------- */

/* ---------- Step 4: Confirmation ---------- */

/* ---------- Order Summary Sidebar ---------- */

/* ---------- Helpers ---------- */

export default CheckoutPage;
