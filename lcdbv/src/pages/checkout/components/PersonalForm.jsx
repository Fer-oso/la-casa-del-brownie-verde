import { Mail, Phone, ShieldCheck, User } from "lucide-react";
import { Field } from "../../components/form/Field";

export const PersonalForm = ({ data, setData }) => {
  const inputChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const { firstname, lastname, email, phone, documentId } = data;

  return (
    <div className="bg-brand-deep rounded-3xl p-6 md:p-8 sticker-border-lime">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-brand-yellow p-3 rounded-full border-2 border-brand-forest">
          <User className="w-5 h-5 text-brand-forest" />
        </div>
        <div>
          <h2 className="font-display text-2xl text-brand-lime">
            Datos personales
          </h2>
          <p className="font-body text-brand-cream/60 text-sm">
            Necesitamos saber a quién enviar tus delicias
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field
          label="Nombre *"
          icon={<User className="w-4 h-4" />}
          name={"firstname"}
          value={firstname}
          onChange={inputChange}
          placeholder="Tu nombre"
        />
        <Field
          label="Apellido *"
          icon={<User className="w-4 h-4" />}
          name={"lastname"}
          value={lastname}
          onChange={inputChange}
          placeholder="Tu apellido"
        />
        <Field
          label="Email *"
          type="email"
          icon={<Mail className="w-4 h-4" />}
          name={"email"}
          value={email}
          onChange={inputChange}
          placeholder="tu@email.com"
        />
        <Field
          label="Teléfono *"
          type="tel"
          icon={<Phone className="w-4 h-4" />}
          name={"phone"}
          value={phone}
          onChange={inputChange}
          placeholder="+52 555 555 5555"
        />
        <div className="sm:col-span-2">
          <Field
            label="Documento de identidad (opcional)"
            name={"documentId"}
            value={documentId}
            onChange={inputChange}
            placeholder="DNI / RUT / RFC"
          />
        </div>
      </div>

      <div className="mt-6 bg-brand-lime/10 border border-brand-lime/30 rounded-xl p-3 flex gap-2 items-start">
        <ShieldCheck className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
        <p className="font-body text-xs text-brand-cream/80">
          Tus datos están protegidos. Solo los usaremos para procesar tu pedido
          y enviarte actualizaciones.
        </p>
      </div>
    </div>
  );
};
