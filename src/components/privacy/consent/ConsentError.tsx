"use client";

export function ConsentError({
  message,
  reload = false,
  className = "",
}: {
  message: string | null;
  reload?: boolean;
  className?: string;
}) {
  if (!message) return null;
  return (
    <div role="alert" className={`text-sm text-red-600 ${className}`}>
      <p>{message}</p>
      {reload ? (
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-1 font-medium text-slate-900 underline underline-offset-2"
        >
          Recargar página
        </button>
      ) : null}
    </div>
  );
}
