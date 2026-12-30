"use client";

import { useState } from "react";
import Link from "next/link";
import {
  dataRequestHref,
  errorCode,
  isUnsupportedError,
  PRIVACY_CONTACT_HREF,
  PRIVACY_CONTROLLER,
  unsubscribeMarketing,
} from "@/lib/privacy";

type Status = "idle" | "sending" | "done" | "invalid" | "unavailable" | "failed";

export function UnsubscribeForm({ token }: { token: string }) {
  const [status, setStatus] = useState<Status>(token ? "idle" : "invalid");

  async function confirm() {
    setStatus("sending");
    try {
      await unsubscribeMarketing(token);
      setStatus("done");
    } catch (err) {
      if (errorCode(err) === "UNSUBSCRIBE_TOKEN_INVALID") setStatus("invalid");
      else setStatus(isUnsupportedError(err) ? "unavailable" : "failed");
    }
  }

  const alternatives = (
    <p className="text-sm text-slate-600">
      Puedes pedir la baja escribiendo a{" "}
      <a href={PRIVACY_CONTACT_HREF} className="[overflow-wrap:anywhere] font-medium text-slate-900 underline">
        {PRIVACY_CONTROLLER.email}
      </a>{" "}
      o desde nuestro{" "}
      <Link href={dataRequestHref()} className="font-medium text-slate-900 underline">
        formulario de contacto
      </Link>
      .
    </p>
  );

  return (
    <div className="mx-auto my-8 w-full max-w-lg space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {status === "done" ? (
        <div role="status" className="space-y-4">
          <h1 className="text-xl font-semibold text-slate-900">Te diste de baja</h1>
          <p className="text-sm text-slate-600">
            Ya no recibirás novedades ni promociones de Icoltex por correo. Seguirás recibiendo los
            mensajes necesarios sobre tu cuenta y tus pedidos. Si cambias de opinión, puedes
            activarlas de nuevo en tu perfil.
          </p>
          <Link
            href="/"
            className="inline-flex rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700"
          >
            Ir al inicio
          </Link>
        </div>
      ) : status === "invalid" || status === "unavailable" ? (
        <>
          <h1 className="text-xl font-semibold text-slate-900">
            {status === "invalid" ? "Enlace no válido" : "No disponible por ahora"}
          </h1>
          <p role="alert" className="text-sm text-slate-600">
            {status === "invalid"
              ? "Este enlace para darte de baja está incompleto o no es válido. Revisa que lo hayas copiado completo."
              : "En este momento no podemos procesar la baja desde esta página."}
          </p>
          {alternatives}
        </>
      ) : (
        <>
          <h1 className="text-xl font-semibold text-slate-900">Darte de baja</h1>
          <p className="text-sm text-slate-600">
            Confirma que ya no quieres recibir novedades y promociones de Icoltex por correo
            electrónico.
          </p>
          {status === "failed" && (
            <div className="space-y-2">
              <p role="alert" className="text-sm text-red-600">
                No pudimos procesar la baja. Intenta de nuevo.
              </p>
              {alternatives}
            </div>
          )}
          <button
            type="button"
            disabled={status === "sending"}
            onClick={() => void confirm()}
            className="w-full rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            {status === "sending" ? "Procesando…" : "Confirmar baja"}
          </button>
        </>
      )}
    </div>
  );
}
