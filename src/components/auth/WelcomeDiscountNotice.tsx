"use client";

export function WelcomeDiscountNotice({
  code,
  onContinue,
}: {
  code: string;
  onContinue: () => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold text-slate-900">Tu 10% de bienvenida</h2>
      <p className="mb-4 text-sm text-slate-600">
        Guarda este código. En tu primera compra, con la sesión iniciada, el descuento se aplica
        solo al pagar.
      </p>
      <p className="mb-5 rounded-xl bg-slate-100 px-4 py-3 text-center font-mono text-lg font-semibold tracking-wide text-slate-900">
        {code}
      </p>
      <button
        type="button"
        onClick={onContinue}
        className="flex w-full items-center justify-center rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-700"
      >
        Continuar
      </button>
    </div>
  );
}
