import Link from 'next/link';
import { ArrowRight, Check, RefreshCw } from 'lucide-react';

const UPDATED_ITEMS = [
  'Grupos de producto',
  'Variantes y colores',
  'Precios',
  'Dimensiones y peso',
  'Datos de empaque',
];

export function SyncActionCard({
  syncing,
  unavailable,
  onSync,
}: {
  syncing: boolean;
  unavailable: boolean;
  onSync: () => void;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="grid gap-6 p-5 @3xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Catálogo vitrina</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Trae desde SAP la información más reciente del catálogo que ven los clientes en la
            tienda. La sincronización automática se ejecuta periódicamente; usa este botón si
            necesitas actualizarlo ahora.
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Qué se actualiza
          </p>
          <ul className="mt-2 grid max-w-3xl gap-2 @md:grid-cols-2 @5xl:grid-cols-3">
            {UPDATED_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check className="h-3 w-3" aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-center gap-3 rounded-lg bg-slate-50 p-4">
          <button
            type="button"
            onClick={onSync}
            disabled={syncing || unavailable}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} aria-hidden />
            {syncing ? 'Sincronizando…' : 'Sincronizar vitrina'}
          </button>
          {syncing && (
            <p role="status" className="text-xs text-slate-600">
              Esto puede tardar varios minutos. Mantén esta página abierta hasta que termine.
            </p>
          )}
          {unavailable && (
            <p className="text-xs text-amber-700">
              La API de Icoltex no está configurada en el servidor. Configúrala para poder
              sincronizar.
            </p>
          )}
          <Link
            href="/admin/products"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Ver catálogo vitrina
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
