"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CONSENT_REQUIRED_MESSAGE,
  DATA_REQUEST_TYPES,
  dataRequestHref,
  fetchAccountPrivacy,
  isConsentOutdated,
  PRIVACY_CONTACT_HREF,
  PRIVACY_CONTROLLER,
  PRIVACY_LINKS,
  updateAccountPrivacy,
  type DataRequestType,
  type PrivacyState,
} from "@/lib/privacy";
import { ConsentCheckbox } from "../consent/ConsentCheckbox";
import { ConsentError } from "../consent/ConsentError";
import { LegalLink } from "../consent/LegalLink";

type LoadState =
  | { status: "loading" | "unsupported" | "failed" }
  | { status: "ready"; privacy: PrivacyState };

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("es-CO", { dateStyle: "long" }).format(new Date(iso));
}

export function AccountPrivacySection() {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [acceptPolicy, setAcceptPolicy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState<{ message: string; reload: boolean } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAccountPrivacy()
      .then((privacy) => {
        if (cancelled) return;
        setState(privacy ? { status: "ready", privacy } : { status: "unsupported" });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "failed" });
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  async function save(changes: Parameters<typeof updateAccountPrivacy>[0], success: string) {
    setSaving(true);
    setNotice("");
    setError(null);
    try {
      setState({ status: "ready", privacy: await updateAccountPrivacy(changes) });
      setAcceptPolicy(false);
      setNotice(success);
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : "No se pudieron guardar los cambios",
        reload: isConsentOutdated(err),
      });
    } finally {
      setSaving(false);
    }
  }

  if (state.status === "loading" || state.status === "unsupported") return null;

  const wrapper = "mt-6 rounded-lg border border-slate-200 bg-white p-6";

  if (state.status !== "ready") {
    return (
      <section className={wrapper} aria-labelledby="privacy-heading">
        <h2 id="privacy-heading" className="mb-3 text-base font-semibold text-slate-900">
          Privacidad y autorizaciones
        </h2>
        <p className="text-sm text-red-600">No pudimos cargar tus preferencias de privacidad.</p>
        <button
          type="button"
          onClick={() => {
            setState({ status: "loading" });
            setAttempt((n) => n + 1);
          }}
          className="mt-3 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Reintentar
        </button>
      </section>
    );
  }

  const { email, policy, marketing } = state.privacy;
  const errorMessage = <ConsentError message={error?.message ?? null} reload={error?.reload} />;

  function handleAccept() {
    if (!acceptPolicy) {
      setNotice("");
      setError({ message: CONSENT_REQUIRED_MESSAGE, reload: false });
      return;
    }
    void save({ dataProcessing: true }, "Registramos tu autorización.");
  }

  return (
    <section className={wrapper} aria-labelledby="privacy-heading">
      <h2 id="privacy-heading" className="mb-4 text-base font-semibold text-slate-900">
        Privacidad y autorizaciones
      </h2>

      <div className="space-y-6">
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-slate-900">Tratamiento de datos personales</h3>
          {policy.accepted ? (
            <p className="text-sm text-slate-600">
              Autorizaste el tratamiento de tus datos
              {policy.acceptedAt ? ` el ${formatDate(policy.acceptedAt)}` : ""} (versión{" "}
              {policy.acceptedVersion}). Consulta la{" "}
              <LegalLink href={PRIVACY_LINKS.policy}>política de tratamiento de datos</LegalLink>.
            </p>
          ) : (
            <>
              <p className="text-sm text-slate-600">
                {policy.acceptedVersion
                  ? "Actualizamos nuestra política. Revísala y confírmanos tu autorización."
                  : "Aún no tenemos registrada tu autorización para esta cuenta."}
              </p>
              <ConsentCheckbox
                name="accountDataProcessing"
                checked={acceptPolicy}
                disabled={saving}
                onChange={(checked) => {
                  setAcceptPolicy(checked);
                  setError(null);
                }}
              >
                Autorizo a Icoltex el tratamiento de mis datos personales para administrar mi
                cuenta y mis compras, según la{" "}
                <LegalLink href={PRIVACY_LINKS.policy}>política de tratamiento de datos</LegalLink>{" "}
                y el <LegalLink href={PRIVACY_LINKS.notice}>aviso de privacidad</LegalLink>.
              </ConsentCheckbox>
              <button
                type="button"
                disabled={saving}
                onClick={handleAccept}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
              >
                Aceptar política
              </button>
              {errorMessage}
            </>
          )}
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-6">
          <h3 className="text-sm font-medium text-slate-900">Novedades y promociones</h3>
          <ConsentCheckbox
            name="accountMarketing"
            checked={marketing.subscribed}
            disabled={saving || (!policy.accepted && !marketing.subscribed)}
            onChange={(subscribed) =>
              void save(
                { marketing: subscribed },
                subscribed
                  ? "Activaste las novedades por correo."
                  : "Desactivaste las novedades por correo.",
              )
            }
            hint={
              !policy.accepted && !marketing.subscribed
                ? "Acepta primero la política de tratamiento de datos para activar esta opción."
                : `Opcional. Los correos sobre tu cuenta y tus pedidos seguirán llegando a ${email}.`
            }
          >
            Quiero recibir novedades y promociones de Icoltex por correo electrónico.
          </ConsentCheckbox>
        </div>

        {notice && (
          <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">
            {notice}
          </p>
        )}
        {policy.accepted && errorMessage}

        <div className="space-y-3 border-t border-slate-200 pt-6">
          <h3 className="text-sm font-medium text-slate-900">Solicitudes sobre tus datos</h3>
          <p className="text-sm text-slate-600">
            Puedes pedir que te informemos qué datos tenemos, corregirlos o eliminarlos. También
            puedes escribir a{" "}
            <a href={PRIVACY_CONTACT_HREF} className="[overflow-wrap:anywhere] font-medium text-slate-900 underline">
              {PRIVACY_CONTROLLER.email}
            </a>
            . Conoce los{" "}
            <LegalLink href={PRIVACY_LINKS.procedure}>plazos y el procedimiento</LegalLink>.
          </p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(DATA_REQUEST_TYPES) as DataRequestType[]).map((type) => (
              <Link
                key={type}
                href={dataRequestHref(type)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {DATA_REQUEST_TYPES[type].label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
