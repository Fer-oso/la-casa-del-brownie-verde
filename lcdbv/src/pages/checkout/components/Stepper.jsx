import { Check, CreditCard, Truck, User } from "lucide-react";

export const Stepper = ({ currentStep }) => {
  const steps = [
    { num: 1, label: "Datos personales", icon: User },
    { num: 2, label: "Envío", icon: Truck },
    { num: 3, label: "Pago", icon: CreditCard },
  ];

  return (
    <div className="bg-brand-deep rounded-3xl p-5 md:p-6 sticker-border-lime">
      <div className="flex items-center justify-between">
        {steps.map((s, idx) => {
          const isActive = currentStep === s.num;
          const isDone = currentStep > s.num;
          const Icon = s.icon;
          return (
            <div key={s.num} className="flex-1 flex items-center">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-brand-yellow border-brand-forest text-brand-forest scale-110"
                      : isDone
                        ? "bg-brand-lime border-brand-forest text-brand-forest"
                        : "bg-brand-forest border-brand-lime/30 text-brand-cream/50"
                  }`}
                >
                  {isDone ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span
                  className={`mt-2 font-heading text-xs md:text-sm text-center ${
                    isActive
                      ? "text-brand-yellow font-bold"
                      : isDone
                        ? "text-brand-lime"
                        : "text-brand-cream/50"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 rounded-full ${
                    currentStep > s.num ? "bg-brand-lime" : "bg-brand-forest"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
