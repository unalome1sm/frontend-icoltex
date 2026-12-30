/**
 * Privacy settings. Versions must match `backend-icoltex/src/config/privacy.ts`:
 * bump both together whenever the published texts change.
 */
export const PRIVACY_POLICY_VERSION = "2026-12-30";
export const PURCHASE_TERMS_VERSION = "2026-12-30";

/** Provisional contact details for data protection requests. */
export const PRIVACY_CONTROLLER = {
  legalName: "IMPORTADORA ICOLTEX SAS",
  nit: "900.769.268-2",
  address:
    "ZONA FRANCA PERMANENTE DE OCCIDENTE N. 20-85 BODEGA 22 MZ 3 ETAPA 1 MOSQUERA CUNDINAMARCA",
  phone: "(601) 7435854",
  email: "oficialdecumplimiento@icoltex.com",
} as const;

export const PRIVACY_CONTACT_HREF = `mailto:${PRIVACY_CONTROLLER.email}`;

/** Stable id shared with the backend to route data protection requests. */
export const PRIVACY_CONTACT_SUBJECT_ID = "datos-personales";

export const PRIVACY_LINKS = {
  policy: "/about/tratamiento-datos",
  notice: "/about/tratamiento-datos/autorizacion-y-aviso",
  purposes: "/about/tratamiento-datos/finalidades",
  rights: "/about/tratamiento-datos/derechos",
  procedure: "/about/tratamiento-datos/pqrs",
  providers: "/about/tratamiento-datos/proveedores-y-transmision",
  purchaseTerms: "/about/politicas",
  unsubscribe: "/privacidad/baja",
} as const;

export const DATA_REQUEST_TYPES = {
  consulta: { label: "Consultar mis datos", message: "Solicito consultar mis datos personales." },
  correccion: {
    label: "Corregir mis datos",
    message: "Solicito corregir mis datos personales. Datos a corregir: ",
  },
  eliminacion: { label: "Eliminar mis datos", message: "Solicito la eliminación de mis datos personales." },
} as const;

export type DataRequestType = keyof typeof DATA_REQUEST_TYPES;

export function isDataRequestType(value: unknown): value is DataRequestType {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(DATA_REQUEST_TYPES, value);
}

/** Contact form with the "Datos personales" reason preselected. */
export function dataRequestHref(type?: DataRequestType): string {
  const params = new URLSearchParams({ motivo: PRIVACY_CONTACT_SUBJECT_ID });
  if (type) params.set("solicitud", type);
  return `/contact?${params.toString()}#contact-form`;
}
