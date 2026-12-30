import { aboutPageMetadata } from "@/lib/seo";

export const metadata = aboutPageMetadata("tratamiento-datos/seguridad-y-modificaciones");

export default function TratamientoDatosSeguridadYModificacionesPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">15–16. SEGURIDAD Y MODIFICACIONES</p>
        <p>
          En desarrollo del principio de seguridad, IMPORTADORA ICOLTEX S.A.S
          adoptará medidas técnicas, humanas y administrativas para otorgar
          seguridad a los registros, evitando adulteración, pérdida, consulta,
          uso o acceso no autorizado o fraudulento.
        </p>
        <p>
          IMPORTADORA ICOLTEX S.A.S se reserva el derecho de modificar la
          presente política según lo requiera su funcionamiento y cumplimiento
          normativo. En caso de cambios sustanciales, se dará a conocer la
          última versión a través de medios físicos o electrónicos.
        </p>
        <p>
          Los cambios sustanciales relacionados con la identificación del Responsable o con la
          finalidad del tratamiento se comunicarán a los titulares de manera oportuna y
          eficiente, antes o a más tardar al momento de implementar las nuevas políticas. Cuando
          cambie la finalidad, se solicitará una nueva autorización. Cada versión publicada en la
          tienda en línea se identifica con un número de versión.
        </p>
      </div>
    </article>
  );
}

