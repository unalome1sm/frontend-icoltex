import { aboutPageMetadata } from "@/lib/seo";
import { PolicyLink, PolicySection } from "@/components/privacy";
import { dataRequestHref, PRIVACY_CONTROLLER } from "@/lib/privacy";

export const metadata = aboutPageMetadata("tratamiento-datos/pqrs");

export default function TratamientoDatosPqrsPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          12. ÁREA RESPONSABLE Y PROCEDIMIENTO (PQRS)
        </p>
        <p>
          IMPORTADORA ICOLTEX S.A.S atenderá peticiones, quejas y reclamos del
          titular a través de su Oficial de Cumplimiento. El titular podrá enviar su solicitud de
          lunes a viernes de 8:00 a.m. a 5:00 p.m. al correo <PolicyLink />, llamar a{" "}
          {PRIVACY_CONTROLLER.phone} o radicarla en {PRIVACY_CONTROLLER.address}.
        </p>
        <p>
          También puede usar el{" "}
          <PolicyLink href={dataRequestHref()}>formulario de contacto</PolicyLink> de la tienda en
          línea con el motivo &quot;Datos personales&quot;, disponible desde su perfil.
        </p>

        <PolicySection title="Quién puede presentar la solicitud">
          <ul className="list-disc space-y-2 pl-5">
            <li>El titular, acreditando su identidad.</li>
            <li>Sus causahabientes, acreditando esa calidad.</li>
            <li>Su representante o apoderado, acreditando la representación o el poder.</li>
            <li>Otra persona, por estipulación a favor de otro o para otro.</li>
          </ul>
          <p>Los derechos de los niños, niñas y adolescentes los ejercen quienes estén facultados para representarlos.</p>
        </PolicySection>

        <PolicySection title="Consultas">
          <p>
            Los titulares podrán consultar la información personal que repose en la base de datos
            y acceder gratuitamente a ella.
          </p>
          <p>
            Las consultas se atienden en un término máximo de{" "}
            <span className="font-medium text-slate-900">diez (10) días hábiles</span> contados a
            partir de la fecha de recibo. Cuando no sea posible atenderlas en ese término, se
            informará al interesado antes del vencimiento, expresando los motivos de la demora y
            la fecha de respuesta, que en ningún caso superará{" "}
            <span className="font-medium text-slate-900">cinco (5) días hábiles</span> siguientes
            al vencimiento del primer término.
          </p>
        </PolicySection>

        <PolicySection title="Reclamos">
          <p>
            El titular que considere que su información debe ser corregida, actualizada o
            suprimida, que quiera revocar su autorización o que advierta un presunto
            incumplimiento de los deberes legales, puede presentar un reclamo que contenga:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>La identificación del titular.</li>
            <li>La descripción de los hechos que dan lugar al reclamo.</li>
            <li>La dirección o el correo para recibir la respuesta.</li>
            <li>Los documentos que quiera hacer valer.</li>
          </ul>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              Si el reclamo está incompleto, se requerirá al interesado dentro de los{" "}
              <span className="font-medium text-slate-900">cinco (5) días hábiles</span> siguientes a su
              recepción para que subsane las fallas. Transcurridos{" "}
              <span className="font-medium text-slate-900">dos (2) meses</span> desde la fecha del
              requerimiento sin que presente la información requerida, se entenderá que ha
              desistido del reclamo.
            </li>
            <li>
              Si quien recibe el reclamo no es competente para resolverlo, dará traslado a quien
              corresponda en un término máximo de dos (2) días hábiles e informará al interesado.
            </li>
            <li>
              Recibido el reclamo completo, se incluirá en la base de datos la leyenda
              &quot;reclamo en trámite&quot; y el motivo, en un término no mayor a dos (2) días
              hábiles. La leyenda se mantendrá hasta que el reclamo se decida.
            </li>
            <li>
              El término máximo para atender el reclamo es de{" "}
              <span className="font-medium text-slate-900">quince (15) días hábiles</span>{" "}
              contados a partir del día siguiente a la fecha de su recibo. Cuando no sea posible
              atenderlo en ese término, se informará al interesado antes del vencimiento los
              motivos de la demora y la fecha de respuesta, que en ningún caso superará{" "}
              <span className="font-medium text-slate-900">ocho (8) días hábiles</span> siguientes
              al vencimiento del primer término.
            </li>
          </ol>
        </PolicySection>

        <PolicySection title="Revocatoria y supresión">
          <p>
            La revocatoria de la autorización y la supresión de los datos se tramitan como un
            reclamo. No proceden cuando el titular tenga un deber legal o contractual de
            permanecer en la base de datos, por ejemplo respecto de la información contable y
            tributaria de sus compras. La autorización para recibir publicidad puede retirarse de
            inmediato desde el perfil o con el enlace de baja de los correos.
          </p>
        </PolicySection>

        <PolicySection title="Quejas ante la Superintendencia de Industria y Comercio">
          <p>
            El titular o causahabiente solo podrá elevar queja ante la Superintendencia de
            Industria y Comercio una vez haya agotado el trámite de consulta o reclamo ante
            IMPORTADORA ICOLTEX S.A.S, conforme al artículo 16 de la Ley 1581 de 2012.
          </p>
        </PolicySection>
      </div>
    </article>
  );
}
