import { ContactPage } from "@/components/contact";
import { CONTACT_SUBJECT_OPTIONS } from "@/lib/contact";
import { DATA_REQUEST_TYPES, isDataRequestType, PRIVACY_CONTACT_SUBJECT_ID } from "@/lib/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contáctanos",
  description:
    "Escríbenos para recibir asesoría sobre telas, cotizaciones y proyectos textiles. Atención por correo, teléfono y WhatsApp.",
  path: "/contact",
});

export default async function ContactRoutePage({
  searchParams,
}: {
  searchParams: Promise<{ motivo?: string | string[]; solicitud?: string | string[] }>;
}) {
  const { motivo, solicitud } = await searchParams;
  const subject = CONTACT_SUBJECT_OPTIONS.find((option) => option.value === motivo)?.value;
  const message =
    subject === PRIVACY_CONTACT_SUBJECT_ID && isDataRequestType(solicitud)
      ? DATA_REQUEST_TYPES[solicitud].message
      : undefined;
  return <ContactPage initialSubject={subject} initialMessage={message} />;
}
