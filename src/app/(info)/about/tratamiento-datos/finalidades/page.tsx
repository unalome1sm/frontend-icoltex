import { aboutPageMetadata } from "@/lib/seo";
import { PolicyLink, PolicySection } from "@/components/privacy";
import { PRIVACY_LINKS } from "@/lib/privacy";

export const metadata = aboutPageMetadata("tratamiento-datos/finalidades");

export default function TratamientoDatosFinalidadesPage() {
  return (
    <article className="mx-auto w-full max-w-4xl">
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="font-semibold text-slate-900">
          3. FINALIDAD CON LA QUE SE EFECTÚA LA RECOLECCIÓN DE DATOS PERSONALES Y
          TRATAMIENTO DE LOS MISMOS
        </p>

        <PolicySection title="Datos que recolectamos en la tienda en línea">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="font-medium text-slate-900">Cuenta:</span> correo electrónico,
              nombre, contraseña (guardada mediante un resumen criptográfico) y, si ingresas con Google, el
              identificador, el correo y el nombre de tu cuenta de Google.
            </li>
            <li>
              <span className="font-medium text-slate-900">Identificación y facturación:</span>{" "}
              nombres, apellidos o razón social, tipo y número de documento, tipo de persona,
              régimen tributario, teléfonos y correos de contacto, cartera y facturación.
            </li>
            <li>
              <span className="font-medium text-slate-900">Entrega:</span> direcciones de
              facturación y entrega, municipio, tipo de vivienda e indicaciones que agregues.
            </li>
            <li>
              <span className="font-medium text-slate-900">Pedidos y pagos:</span> productos
              comprados, valores, estado del pedido, guía de envío, medio de pago utilizado y
              referencia de la transacción. No almacenamos los datos de tu tarjeta.
            </li>
            <li>
              <span className="font-medium text-slate-900">Contacto y opiniones:</span> los datos
              y mensajes que envías por el formulario de contacto y las reseñas que publicas.
            </li>
            <li>
              <span className="font-medium text-slate-900">Prueba de autorización:</span> correo,
              finalidad autorizada, decisión, versión de la política, canal, fecha y hora.
            </li>
          </ul>
        </PolicySection>

        <PolicySection title="Finalidades necesarias para usar la tienda en línea">
          <p>
            Al autorizar el tratamiento en la tienda en línea, IMPORTADORA ICOLTEX S.A.S podrá
            recolectar, almacenar, usar, transmitir, suprimir y, en general, tratar tus datos
            para:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Crear y administrar tu cuenta, verificar tu identidad y proteger el acceso.</li>
            <li>
              Cotizar el envío, gestionar y procesar tus pedidos y confirmar el pago con la
              pasarela de pagos.
            </li>
            <li>
              Registrarte como cliente en nuestro sistema administrativo, expedir comprobantes y
              facturas electrónicas y gestionar la cartera.
            </li>
            <li>Despachar, transportar y entregar tus pedidos y hacer seguimiento al envío.</li>
            <li>
              Enviarte comunicaciones necesarias sobre tu cuenta y tus pedidos, como códigos de
              verificación y comprobantes.
            </li>
            <li>
              Otorgar el descuento de bienvenida y verificar, con tu documento de identidad, que
              se use una sola vez.
            </li>
            <li>Atender consultas, solicitudes, garantías, quejas y reclamos.</li>
            <li>Publicar las reseñas de productos que decidas escribir.</li>
            <li>Prevenir fraudes y mantener la seguridad de la tienda.</li>
            <li>
              Conservar la prueba de tus autorizaciones y atender el ejercicio de tus derechos.
            </li>
            <li>Cumplir obligaciones legales, contables, tributarias y comerciales.</li>
          </ul>
          <p>
            Para estas finalidades nos apoyamos en{" "}
            <PolicyLink href={PRIVACY_LINKS.providers}>proveedores tecnológicos y logísticos</PolicyLink>.
          </p>
        </PolicySection>

        <PolicySection title="Finalidad opcional: novedades y promociones">
          <p>
            Solo si lo autorizas de manera separada, usaremos tu correo electrónico para enviarte
            novedades, lanzamientos y promociones de Icoltex. Esta autorización es voluntaria: no
            es necesaria para crear tu cuenta, comprar ni obtener el descuento de bienvenida.
            Puedes retirarla en cualquier momento desde tu perfil, con el enlace de baja incluido
            en esos correos o escribiendo a <PolicyLink />.
          </p>
        </PolicySection>

        <PolicySection title="Finalidades generales">
          <p>IMPORTADORA ICOLTEX S.A.S, podrá hacer uso de los datos personales para:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Ejecutar la relación contractual existente con sus grupos de interés.</li>
            <li>Proveer los servicios y/o productos requeridos por sus usuarios y/o clientes.</li>
            <li>Informar sobre nuevos servicios y/o productos o sobre cambios en los mismos.</li>
            <li>Evaluar la calidad del servicio y/o productos.</li>
            <li>Realizar estudios sobre hábitos de consumo relacionados con sus productos y/o servicios.</li>
            <li>
              Enviar información comercial, publicitaria o promocional por medios físicos o digitales.
            </li>
            <li>Desarrollar procesos de selección, evaluación y vinculación laboral.</li>
            <li>Soportar procesos de auditoría interna o externa.</li>
            <li>Registrar información de empleados, pensionados y/o colaboradores.</li>
            <li>Suministrar datos a filiales o vinculadas cuando se requiera para los fines aquí indicados.</li>
            <li>
              Usar datos de seguridad (documentos y videograbaciones) para fines de seguridad y como prueba.
            </li>
            <li>
              Subcontratar terceros para procesamiento, con medidas de seguridad y acuerdos de confidencialidad.
            </li>
          </ul>
          <p>
            En el caso de los datos recolectados en la tienda en línea, el envío de información
            comercial, publicitaria o promocional se rige por la autorización opcional descrita
            arriba y se realiza únicamente por correo electrónico.
          </p>
        </PolicySection>
      </div>
    </article>
  );
}
