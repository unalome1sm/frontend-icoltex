import { aboutPageMetadata } from "@/lib/seo";
import { ControllerDetails, PolicyLink, PolicySection } from "@/components/privacy";
import { dataRequestHref, PRIVACY_LINKS } from "@/lib/privacy";

export const metadata = aboutPageMetadata("tratamiento-datos/autorizacion-y-aviso");

export default function TratamientoDatosAutorizacionYAvisoPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          7–8. SOLICITUD DE AUTORIZACIÓN Y AVISO DE PRIVACIDAD
        </p>
        <p>
          Con antelación y/o al momento de efectuar la recolección del dato
          personal, IMPORTADORA ICOLTEX S.A.S solicitará al titular del dato su
          autorización para efectuar su recolección y tratamiento, indicando la
          finalidad para la cual se solicita el dato, utilizando medios técnicos
          automatizados, escritos u orales, que permitan conservar prueba de la
          autorización.
        </p>
        <p>
          En el evento en el que IMPORTADORA ICOLTEX S.A.S no pueda poner a
          disposición del titular del dato personal la presente política,
          publicará el aviso de privacidad para consulta posterior.
        </p>

        <PolicySection title="Cómo se otorga la autorización en la tienda en línea">
          <p>
            La autorización es previa, expresa e informada. Se otorga marcando una casilla, que
            aparece sin marcar, en alguno de estos momentos:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Al crear una cuenta con correo electrónico o con Google.</li>
            <li>
              En el primer paso de la compra, antes de cotizar el envío. Las condiciones de compra
              se aceptan en una casilla distinta, en el paso de pago.
            </li>
            <li>Al enviar un mensaje por el formulario de contacto.</li>
            <li>Desde la sección de privacidad del perfil, si ya tienes una cuenta.</li>
          </ul>
          <p>
            La autorización para recibir novedades y promociones por correo se solicita en una
            casilla independiente y opcional. Dejarla sin marcar en una compra posterior no
            modifica una suscripción anterior.
          </p>
          <p>
            Como prueba conservamos un registro electrónico con tu correo, la finalidad, la
            decisión tomada, la versión de la política aceptada, el canal, la fecha y la hora y,
            cuando aplica, la referencia del pedido. Cada cambio posterior queda en un nuevo
            registro. Puedes solicitar copia de esta prueba.
          </p>
          <p>
            Si no autorizas el tratamiento necesario, no podremos crear tu cuenta, procesar tu
            compra ni atender tu mensaje. No se requiere autorización en los casos previstos en el
            artículo 10 de la Ley 1581 de 2012.
          </p>
        </PolicySection>

        <PolicySection title="Aviso de privacidad" id="aviso">
          <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="space-y-2">
              <p className="font-medium text-slate-900">Responsable del tratamiento</p>
              <ControllerDetails />
            </div>
            <div className="space-y-2">
              <p className="font-medium text-slate-900">Tratamiento y finalidad</p>
              <p>
                Recolectamos, almacenamos, usamos, transmitimos y suprimimos tus datos de
                identificación, contacto, facturación, entrega y compra para administrar tu
                cuenta, cotizar el envío, procesar, cobrar, facturar y entregar tus pedidos,
                otorgar el descuento de bienvenida, atender tus solicitudes y cumplir obligaciones
                legales. Para ello compartimos los datos necesarios con proveedores de pago,
                transporte, gestión empresarial, alojamiento, correo e inicio de sesión, algunos
                ubicados fuera de Colombia.
              </p>
              <p>
                Únicamente si lo autorizas por separado, te enviaremos novedades y promociones por
                correo electrónico.
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-slate-900">Datos sensibles y de menores de edad</p>
              <p>
                La tienda en línea no solicita datos sensibles. Responder preguntas sobre datos
                sensibles o sobre datos de niños, niñas y adolescentes es facultativo.
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-slate-900">Tus derechos</p>
              <p>
                Puedes conocer, actualizar y rectificar tus datos; solicitar prueba de la
                autorización; ser informado sobre su uso; presentar quejas ante la
                Superintendencia de Industria y Comercio; revocar la autorización o solicitar la
                supresión cuando proceda, y acceder gratuitamente a tus datos. Ejerce estos
                derechos escribiendo a <PolicyLink /> o mediante el{" "}
                <PolicyLink href={dataRequestHref()}>formulario de contacto</PolicyLink>.
              </p>
            </div>
            <p>
              Consulta la{" "}
              <PolicyLink href={PRIVACY_LINKS.policy}>política de tratamiento de datos</PolicyLink>
              , las <PolicyLink href={PRIVACY_LINKS.purposes}>finalidades completas</PolicyLink>,
              los <PolicyLink href={PRIVACY_LINKS.providers}>proveedores</PolicyLink> y el{" "}
              <PolicyLink href={PRIVACY_LINKS.procedure}>procedimiento de consultas y reclamos</PolicyLink>.
            </p>
          </div>
        </PolicySection>
      </div>
    </article>
  );
}
