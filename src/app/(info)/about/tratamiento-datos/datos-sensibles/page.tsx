import { aboutPageMetadata } from "@/lib/seo";

export const metadata = aboutPageMetadata("tratamiento-datos/datos-sensibles");

export default function TratamientoDatosSensiblesPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          10–11. DATOS SENSIBLES, VIDEOVIGILANCIA Y BIOMÉTRICOS
        </p>
        <p>
          IMPORTADORA ICOLTEX S.A.S no recolectará ni tratará Datos Personales
          ligados exclusivamente a ideologías políticas, creencias religiosas,
          vida sexual u origen étnico, salvo autorización expresa del Titular y
          en aquellos casos de Ley.
        </p>
        <p>
          La tienda en línea no solicita datos sensibles. Cuando en otro canal se soliciten, el
          titular será informado de su carácter sensible y de que no está obligado a autorizar su
          tratamiento.
        </p>
        <p className="font-medium text-slate-900">Datos de niños, niñas y adolescentes</p>
        <p>
          El tratamiento de datos de menores de edad solo procede cuando responda y respete su interés superior, asegure el
          respeto de sus derechos fundamentales y cuente con la autorización de su representante
          legal, previo ejercicio del derecho del menor a ser escuchado.
        </p>
        <p className="font-medium text-slate-900">
          Finalidad de tratamiento de fotos y videos
        </p>
        <p>
          Todas las personas que ingresan a las instalaciones serán grabadas y
          monitoreadas, con fines de seguridad de las instalaciones, las
          personas y los bienes.
        </p>
        <p className="text-xs text-slate-500">
          Nota: El documento completo incluye lineamientos y reglas para
          conservación, confidencialidad y ejercicio de derechos en sistemas de
          videovigilancia.
        </p>
      </div>
    </article>
  );
}

