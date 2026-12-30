"use client";

import { ArrowRight } from "lucide-react";
import { GoogleSignInButton } from "@/components/auth/google/GoogleSignInButton";
import type { GoogleConsentFlow } from "@/hooks/useGoogleAuth";
import { REGISTRATION_MARKETING_HINT, REGISTRATION_PURPOSE } from "@/hooks/useRegistrationConsent";
import { ConsentError } from "../consent/ConsentError";
import { ConsentFields } from "../consent/ConsentFields";

export function GoogleConsentStep({ flow }: { flow: GoogleConsentFlow }) {
  const { step, loading, error } = flow;
  if (!step) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold text-slate-900">Crea tu cuenta con Google</h2>
      <p className="mb-5 break-words text-sm text-slate-600">
        {step.email ? (
          <>
            Aún no tienes una cuenta con <strong>{step.email}</strong>.{" "}
          </>
        ) : (
          "Aún no tienes una cuenta en Icoltex. "
        )}
        Para crearla necesitamos tu autorización.
      </p>

      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          void flow.confirm();
        }}
      >
        {step.expired ? (
          <>
            <p role="status" className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
              Tu acceso con Google venció. Guardamos tu elección: vuelve a continuar con la misma
              cuenta de Google para terminar.
            </p>
            <GoogleSignInButton
              label="Continuar con Google"
              onCredential={flow.retryWithToken}
              onError={flow.setError}
              disabled={loading}
            />
          </>
        ) : (
          <ConsentFields
            value={step.choices}
            onChange={flow.setChoices}
            purpose={REGISTRATION_PURPOSE}
            marketingHint={REGISTRATION_MARKETING_HINT}
            invalid={Boolean(error)}
          />
        )}

        <ConsentError message={error} reload={step.outdated} />

        {!step.expired && (
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Creando cuenta..." : "Crear cuenta"}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          disabled={loading}
          onClick={flow.cancel}
          className="w-full text-sm text-slate-500 hover:text-slate-700"
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}
