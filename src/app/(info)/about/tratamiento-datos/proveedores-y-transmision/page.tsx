import { aboutPageMetadata } from "@/lib/seo";
import { PolicyLink, PolicySection } from "@/components/privacy";

export const metadata = aboutPageMetadata("tratamiento-datos/proveedores-y-transmision");

const PROVIDERS = [
  {
    name: "Wompi",
    service: "Procesamiento de pagos.",
    data: "Referencia y valor del pedido, y los datos que ingresas directamente en su pasarela.",
  },
  {
    name: "TCC",
    service: "Transporte y entrega de pedidos.",
    data: "Identificación, nombre, teléfono y dirección de entrega.",
  },
  {
    name: "SAP y Tangara",
    service: "Gestión administrativa, registro de clientes, pedidos y facturación, e integración entre sistemas.",
    data: "Datos de identificación, contacto, facturación, entrega y detalle de los pedidos.",
  },
  {
    name: "MongoDB Atlas",
    service: "Alojamiento de la base de datos de la tienda.",
    data: "Datos de cuentas, pedidos y registros de autorización.",
  },
  {
    name: "Railway",
    service: "Alojamiento de los servidores que procesan las solicitudes de la tienda.",
    data: "Datos que se procesan al usar la tienda.",
  },
  {
    name: "Vercel",
    service: "Alojamiento y entrega del sitio web.",
    data: "Datos técnicos de navegación y datos que transitan por el sitio.",
  },
  {
    name: "Google",
    service: "Inicio de sesión con cuenta de Google, cuando eliges esa opción.",
    data: "Identificador de la cuenta, correo y nombre.",
  },
  {
    name: "Proveedor de correo electrónico",
    service: "Envío de códigos de verificación, comprobantes y mensajes de contacto.",
    data: "Correo electrónico y contenido de cada mensaje.",
  },
];

export default function TratamientoDatosProveedoresPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          13–14. PROVEEDORES, TRANSMISIÓN Y TRANSFERENCIA DE DATOS
        </p>
        <p>
          Para operar la tienda en línea, IMPORTADORA ICOLTEX S.A.S comparte con proveedores los
          datos personales necesarios para prestar cada servicio.
        </p>

        <PolicySection title="Proveedores de la tienda en línea">
          <ul className="space-y-3">
            {PROVIDERS.map((provider) => (
              <li key={provider.name} className="rounded-lg border border-slate-200 p-4">
                <p className="font-medium text-slate-900">{provider.name}</p>
                <p>{provider.service}</p>
                <p className="text-slate-600">Datos: {provider.data}</p>
              </li>
            ))}
          </ul>
          <p>
            Algunos proveedores, como la pasarela de pagos, también tratan datos bajo su propia
            responsabilidad y conforme a sus políticas.
          </p>
        </PolicySection>

        <PolicySection title="Transmisión nacional e internacional">
          <p>
            Los encargados tratan los datos por cuenta de IMPORTADORA ICOLTEX S.A.S, únicamente
            para las finalidades autorizadas y bajo obligaciones de seguridad y confidencialidad,
            de acuerdo con el Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015.
          </p>
          <p>
            Algunos de estos proveedores pueden almacenar o procesar la información en servidores
            ubicados fuera de Colombia. Al autorizar el tratamiento, el titular acepta esa
            transmisión internacional en los términos de esta política.
          </p>
        </PolicySection>

        <PolicySection title="Transferencia de datos">
          <p>
            La transferencia de datos a otros responsables, en Colombia o en el exterior, solo se
            realizará con autorización expresa del titular o en los casos permitidos por la ley,
            observando el artículo 26 de la Ley 1581 de 2012. También podrán entregarse datos a
            entidades públicas o administrativas en ejercicio de sus funciones legales o por orden
            judicial.
          </p>
          <p>
            Para más información sobre los terceros que intervienen en el tratamiento de tus
            datos, escribe a <PolicyLink />.
          </p>
        </PolicySection>
      </div>
    </article>
  );
}
