import { aboutPageMetadata } from "@/lib/seo";

export const metadata = aboutPageMetadata("tratamiento-datos/limitaciones");

export default function TratamientoDatosLimitacionesPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          9. LIMITACIONES TEMPORALES AL TRATAMIENTO
        </p>
        <p>
          IMPORTADORA ICOLTEX S.A.S sólo podrá recolectar, almacenar, usar o
          circular los datos personales durante el tiempo que sea razonable y
          necesario, de acuerdo con las finalidades que justificaron el
          tratamiento, atendiendo a disposiciones aplicables y aspectos
          administrativos, contables, fiscales, jurídicos e históricos.
        </p>
        <p>
          Una vez cumplida la finalidad, procederá a la supresión de los datos
          personales, salvo que deban conservarse para cumplir una obligación
          legal o contractual.
        </p>
        <p>
          En la tienda en línea, los datos de la cuenta se conservan mientras esta permanezca
          activa; los datos de pedidos y facturación, durante el tiempo exigido por las normas
          comerciales, contables y tributarias; los datos para publicidad, hasta que el titular
          retire su autorización, y la prueba de las autorizaciones, durante el tiempo necesario
          para acreditar el cumplimiento de la ley.
        </p>
      </div>
    </article>
  );
}

