import { aboutPageMetadata } from "@/lib/seo";
import { ControllerDetails, PolicyLink, PolicySection } from "@/components/privacy";
import { ICOLTEX_INFO_SECTIONS } from "@/components/info/infoNav";
import { dataRequestHref, PRIVACY_LINKS, PRIVACY_POLICY_VERSION } from "@/lib/privacy";

export const metadata = aboutPageMetadata("tratamiento-datos");

const POLICY_SECTIONS = (
  ICOLTEX_INFO_SECTIONS.find((section) =>
    section.items?.some((item) => item.href === PRIVACY_LINKS.policy),
  )?.items ?? []
).filter((item) => item.href !== PRIVACY_LINKS.policy);

export default function TratamientoDatosIndexPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-6 text-sm leading-relaxed text-slate-700">
        <div className="space-y-1">
          <p className="font-semibold text-slate-900">POLÍTICA DE TRATAMIENTO DE DATOS</p>
          <p className="text-xs text-slate-500">Versión {PRIVACY_POLICY_VERSION}</p>
        </div>

        <ControllerDetails />

        <PolicySection title="Área responsable de atender solicitudes">
          <p>
            El Oficial de Cumplimiento atiende las consultas, reclamos y demás solicitudes sobre
            datos personales en el correo <PolicyLink />, por teléfono o en la dirección indicada.
            También puedes usar nuestro{" "}
            <PolicyLink href={dataRequestHref()}>formulario de contacto</PolicyLink> eligiendo el
            motivo &quot;Datos personales&quot;.
          </p>
        </PolicySection>

        <PolicySection title="Contenido de la política">
          <ul className="list-disc space-y-2 pl-5">
            {POLICY_SECTIONS.map((item) => (
              <li key={item.href}>
                <PolicyLink href={item.href}>{item.label}</PolicyLink>
              </li>
            ))}
          </ul>
        </PolicySection>
      </div>
    </article>
  );
}
