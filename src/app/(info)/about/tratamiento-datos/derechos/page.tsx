import { aboutPageMetadata } from "@/lib/seo";
import { PolicyLink } from "@/components/privacy";
import { PRIVACY_LINKS } from "@/lib/privacy";

export const metadata = aboutPageMetadata("tratamiento-datos/derechos");

export default function TratamientoDatosDerechosPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          5. DERECHOS DE LOS TITULARES DE DATOS PERSONALES
        </p>
        <p>
          Los titulares de datos personales podrán ejercer los siguientes
          derechos respecto de sus datos:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="font-medium text-slate-900">Acceso:</span> consultar
            de manera gratuita al menos una vez al mes calendario, y cuando haya
            cambios sustanciales.
          </li>
          <li>
            <span className="font-medium text-slate-900">
              Actualización, rectificación y supresión:
            </span>{" "}
            solicitar corrección o eliminación cuando proceda.
          </li>
          <li>
            <span className="font-medium text-slate-900">Revocar la autorización:</span>{" "}
            retirar la autorización otorgada cuando no se respeten los principios, derechos y
            garantías constitucionales y legales, o en cualquier momento, salvo que exista un
            deber legal o contractual de permanecer en la base de datos.
          </li>
          <li>
            <span className="font-medium text-slate-900">
              Solicitar prueba de autorización:
            </span>{" "}
            salvo excepciones legales.
          </li>
          <li>
            <span className="font-medium text-slate-900">Ser informado:</span>{" "}
            sobre el uso del dato personal.
          </li>
          <li>
            <span className="font-medium text-slate-900">Quejas:</span>{" "}
            presentar quejas ante la Superintendencia de Industria y Comercio.
          </li>
        </ul>
        <p>
          Consulta cómo ejercer estos derechos en el{" "}
          <PolicyLink href={PRIVACY_LINKS.procedure}>procedimiento de consultas y reclamos</PolicyLink>.
        </p>
        <p className="text-xs text-slate-500">
          Nota: Para ejercer derechos, el titular o representante debe demostrar
          identidad y legitimación. Los derechos de menores se ejercen por sus
          representantes.
        </p>
      </div>
    </article>
  );
}

