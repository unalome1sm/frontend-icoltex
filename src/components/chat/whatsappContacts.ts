export type WhatsAppContact = {
  id: string;
  label: string;
  phone: string;
  message: string;
};

export const WHATSAPP_CONTACTS: readonly WhatsAppContact[] = [
  {
    id: "sales",
    label: "Ventas",
    phone: "573105623113",
    message: "Hola, quiero información sobre productos Icoltex.",
  },
  {
    id: "support",
    label: "Soporte",
    phone: "573208564350",
    message: "Hola, necesito ayuda con mi pedido.",
  },
];

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const withCountry = digits.startsWith("57") ? digits : `57${digits}`;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`;
}
