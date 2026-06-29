import { useCart } from "../hooks/shoppingCart/cartContext";

type Step = 1 | 2 | 3 | 4;

interface PersonalData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  documentId: string;
}

interface ShippingData {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  notes: string;
  shippingMethod: "standard" | "express" | "pickup";
}

interface PaymentData {
  method: "card" | "transfer" | "wallet";
  cardNumber: string;
  cardName: string;
  cardExpiry: string;
  cardCvc: string;
  saveCard: boolean;
}

interface PaymentStepProps {
  data: PaymentData;
  setData: (d: PaymentData) => void;
  acceptTerms: boolean;
  setAcceptTerms: (v: boolean) => void;
  personal: PersonalData;
  shipping: ShippingData;
  formatCardNumber: (v: string) => string;
  formatExpiry: (v: string) => string;
}

interface OrderSummaryProps {
  items: ReturnType<typeof useCart>["items"];
  totalItems: number;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  shippingMethod: ShippingData["shippingMethod"];
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  icon?: React.ReactNode;
}
