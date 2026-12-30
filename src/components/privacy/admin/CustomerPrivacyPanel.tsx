"use client";

import { useEffect, useState } from "react";
import {
  fetchCustomerPrivacy,
  type ConsentPurpose,
  type ConsentSource,
  type CustomerPrivacy,
  type PrivacyState,
} from "@/lib/privacy";

const PURPOSE_LABELS: Record<ConsentPurpose, string> = {
  data_processing: "Tratamiento de datos",
  purchase_terms: "Condiciones de compra",
  marketing: "Publicidad por correo",
};

const SOURCE_LABELS: Record<ConsentSource, string> = {
  register: "Registro",
  google: "Google",
  checkout: "Checkout",
  contact: "Contacto",
  account: "Perfil",
  unsubscribe_link: "Enlace de baja",
};

const MARKETING_STATUS: Record<PrivacyState["marketing"]["status"], { label: string; style: string }> = {
  subscribed: { label: "Suscrito", style: "bg-emerald-50 text-emerald-700" },
  unsubscribed: { label: "Dado de baja", style: "bg-red-50 text-red-700" },
  none: { label: "Sin suscripción", style: "bg-slate-100 text-slate-700" },
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

type Result = { email: string; privacy: CustomerPrivacy | null; failed: boolean };

export function CustomerPrivacyPanel({ email }: { email: string }) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchCustomerPrivacy(email)
      .then((privacy) => {
        if (!cancelled) setResult({ email, privacy, failed: false });
      })
      .catch(() => {
        if (!cancelled) setResult({ email, privacy: null, failed: true });
      });
    return () => {
      cancelled = true;
    };
  }, [email]);

  if (result?.email !== email || (!result.privacy && !result.failed)) return null;
  const { privacy } = result;

  return (
    <section className="space-y-3 border-t border-slate-100 pt-3">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        Autorizaciones de datos
      </h3>
      {!privacy ? (
        <p className="text-xs text-red-600">No se pudo cargar el historial de autorizaciones.</p>
      ) : (
        <>
          <dl className="space-y-1.5 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <dt className="text-slate-600">Política de datos</dt>
              <dd className="text-slate-900">
                {privacy.policy.accepted
                  ? `Aceptada (${privacy.policy.acceptedVersion})`
                  : privacy.policy.acceptedVersion
                    ? `Versión anterior (${privacy.policy.acceptedVersion})`
                    : "Sin registro"}
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <dt className="text-slate-600">Publicidad por correo</dt>
              <dd
                className={`rounded-full px-2 py-0.5 text-xs ${MARKETING_STATUS[privacy.marketing.status].style}`}
              >
                {MARKETING_STATUS[privacy.marketing.status].label}
              </dd>
            </div>
          </dl>

          {privacy.history.length === 0 ? (
            <p className="text-xs text-slate-500">
              Este cliente no tiene autorizaciones registradas.
            </p>
          ) : (
            <ul className="max-h-72 space-y-2 overflow-y-auto">
              {privacy.history.map((entry) => (
                <li key={entry.id} className="rounded-lg border border-slate-100 px-3 py-2 text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-x-2">
                    <p className="font-medium text-slate-900">{PURPOSE_LABELS[entry.purpose]}</p>
                    <span
                      className={`shrink-0 text-xs font-medium ${
                        entry.action === "granted" ? "text-emerald-700" : "text-red-700"
                      }`}
                    >
                      {entry.action === "granted" ? "Aceptada" : "Revocada"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {formatDate(entry.occurredAt)} · {SOURCE_LABELS[entry.source]} · v. {entry.version}
                  </p>
                  {entry.orderReference && (
                    <p className="[overflow-wrap:anywhere] text-xs text-slate-500">Pedido {entry.orderReference}</p>
                  )}
                  {!entry.emailVerified && (
                    <p className="text-xs text-amber-700">
                      Correo no verificado
                      {entry.purpose === "marketing" ? ": no activa la suscripción" : ""}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
