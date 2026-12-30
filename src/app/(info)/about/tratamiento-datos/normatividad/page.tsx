import { aboutPageMetadata } from "@/lib/seo";

export const metadata = aboutPageMetadata("tratamiento-datos/normatividad");

export default function TratamientoDatosNormatividadPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          1. NORMATIVIDAD LEGAL Y ÁMBITO DE APLICACIÓN
        </p>
        <p>
          La presente política de Tratamiento de datos personales es elaborada
          de conformidad con lo dispuesto en la Constitución Política, la Ley
          1581 de 2012, el Decreto Reglamentario 1377 de 2013, el Decreto 1074
          de 26 de Mayo de 2015 y demás disposiciones complementarias y
          concordantes y será aplicada por IMPORTADORA ICOLTEX S.A.S, respecto a
          la recolección, almacenamiento, uso, circulación, supresión y de todas
          aquellas actividades que constituyan tratamiento de datos personales.
        </p>
        <p>
          Esta política aplica a los datos personales recolectados por cualquier canal de
          IMPORTADORA ICOLTEX S.A.S, incluida su tienda en línea, respecto de clientes,
          visitantes, usuarios registrados y demás titulares.
        </p>
      </div>
    </article>
  );
}

