import { aboutPageMetadata } from "@/lib/seo";
import { PolicyLink } from "@/components/privacy";
import { PRIVACY_LINKS, PRIVACY_POLICY_VERSION } from "@/lib/privacy";

export const metadata = aboutPageMetadata("tratamiento-datos/vigencia");

export default function TratamientoDatosVigenciaPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          17–18. ACEPTACIÓN, VIGENCIA Y NOTAS ACLARATORIAS
        </p>
        <p>
          El titular de la información acepta el tratamiento de sus datos
          personales conforme las finalidades de la política al ingresar
          voluntariamente a las instalaciones, contraer un vínculo laboral, ser
          proveedor de bienes o servicios o contraer cualquier otro vínculo
          contractual con IMPORTADORA ICOLTEX S.A.S.
        </p>
        <p>
          En la tienda en línea, la aceptación se otorga de forma expresa mediante las casillas
          dispuestas para ello, según se describe en{" "}
          <PolicyLink href={PRIVACY_LINKS.notice}>Autorización y aviso de privacidad</PolicyLink>.
        </p>
        <p>
          La presente política de tratamiento de la información entra en
          vigencia a partir del <span className="font-medium text-slate-900">01 de julio del 2023</span>.
          La versión publicada en la tienda en línea es la{" "}
          <span className="font-medium text-slate-900">{PRIVACY_POLICY_VERSION}</span>. Las bases
          de datos estarán vigentes mientras se cumplan las finalidades del tratamiento y las
          obligaciones legales o contractuales aplicables.
        </p>
        <div className="space-y-2">
          <p className="font-medium text-slate-900">Notas aclaratorias</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>
              Ningún trabajador, proveedor, visitante o cliente podrá grabar,
              tomar fotos o videos sin autorización previa para fines personales
              no autorizados.
            </li>
            <li>
              Quien infrinja la política con fines diferentes a los establecidos,
              quedará expuesto a las consecuencias legales aplicables.
            </li>
          </ol>
        </div>
        <p className="text-xs text-slate-500">
          Versión original publicada y aprobada en la ciudad de Bogotá a los 30 días del mes de
          junio del 2023.
        </p>
      </div>
    </article>
  );
}

