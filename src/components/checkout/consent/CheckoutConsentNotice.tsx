"use client";

type Props = {
  onGoToConsent: () => void;
  className?: string;
};

/** Explains why shipping is not quoted and leads back to step 1. */
export function CheckoutConsentNotice({ onGoToConsent, className = "" }: Props) {
  return (
    <div role="status" className={`rounded-lg border border-amber-200 bg-amber-50 p-4 ${className}`}>
      <p className="text-sm font-semibold text-amber-900">Falta tu autorización de datos</p>
      <p className="mt-1 text-sm text-amber-900">
        Para cotizar el envío y calcular el total usamos tu número de documento. Autoriza el
        tratamiento de tus datos en el paso 1 para continuar.
      </p>
      <button
        type="button"
        onClick={onGoToConsent}
        className="mt-3 rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-900 ring-1 ring-amber-300 transition hover:bg-amber-100"
      >
        Ir al paso 1
      </button>
    </div>
  );
}
