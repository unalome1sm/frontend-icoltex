import { aboutPageMetadata } from "@/lib/seo";

export const metadata = aboutPageMetadata("tratamiento-datos/definiciones");

export default function TratamientoDatosDefinicionesPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">2. DEFINICIONES</p>
        <p>
          Para efectos de la ejecución de la presente política y de conformidad
          con la normatividad legal, serán aplicables las siguientes
          definiciones:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="font-medium text-slate-900">Autorización:</span>{" "}
            Consentimiento previo, expreso e informado del Titular para llevar a
            cabo el Tratamiento de datos personales.
          </li>
          <li>
            <span className="font-medium text-slate-900">Aviso de privacidad:</span>{" "}
            Documento físico, electrónico o en cualquier otro formato generado
            por el responsable que se pone a disposición del Titular para el
            tratamiento de sus datos personales.
          </li>
          <li>
            <span className="font-medium text-slate-900">Base de Datos:</span>{" "}
            Conjunto organizado de datos personales que sea objeto de
            Tratamiento.
          </li>
          <li>
            <span className="font-medium text-slate-900">Dato personal:</span>{" "}
            Cualquier información vinculada o que pueda asociarse a una o varias
            personas naturales determinadas o determinables.
          </li>
          <li>
            <span className="font-medium text-slate-900">Dato público:</span> Es
            el dato calificado como tal según los mandatos de la ley o de la
            Constitución Política y aquel que no sea semiprivado, privado o
            sensible.
          </li>
          <li>
            <span className="font-medium text-slate-900">Dato privado:</span> Es
            el dato que por su naturaleza íntima o reservada sólo es relevante
            para el titular.
          </li>
          <li>
            <span className="font-medium text-slate-900">Datos sensibles:</span>{" "}
            Se entiende por datos sensibles aquellos que afectan la intimidad
            del Titular o cuyo uso indebido puede generar su discriminación.
          </li>
          <li>
            <span className="font-medium text-slate-900">Encargado del Tratamiento:</span>{" "}
            Persona natural o jurídica, pública o privada, que realice el
            Tratamiento de datos personales por cuenta del Responsable del
            Tratamiento.
          </li>
          <li>
            <span className="font-medium text-slate-900">Responsable del Tratamiento:</span>{" "}
            Persona natural o jurídica que decida sobre la base de datos y/o el
            Tratamiento de los datos.
          </li>
          <li>
            <span className="font-medium text-slate-900">Titular:</span> Persona
            natural cuyos datos personales sean objeto de Tratamiento.
          </li>
          <li>
            <span className="font-medium text-slate-900">Tratamiento:</span>{" "}
            Cualquier operación sobre datos personales, como recolección,
            almacenamiento, uso, circulación o supresión.
          </li>
          <li>
            <span className="font-medium text-slate-900">Transferencia:</span>{" "}
            Tiene lugar cuando el Responsable y/o Encargado del Tratamiento de datos personales,
            ubicado en Colombia, envía la información o los datos personales a un receptor, que a
            su vez es Responsable del Tratamiento y se encuentra dentro o fuera del país.
          </li>
          <li>
            <span className="font-medium text-slate-900">Transmisión:</span>{" "}
            Tratamiento de datos personales que implica la comunicación de los mismos dentro o
            fuera del territorio de la República de Colombia cuando tenga por objeto la
            realización de un Tratamiento por el Encargado por cuenta del Responsable.
          </li>
        </ul>
      </div>
    </article>
  );
}

