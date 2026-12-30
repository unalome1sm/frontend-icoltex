'use client';

import { SubscribersExportButton } from '@/components/privacy';

export function CustomersHeader({
  total,
  onCreateAdmin,
}: {
  total: number;
  onCreateAdmin: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Clientes</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          {new Intl.NumberFormat('es-CO').format(total)} compradores de la tienda
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <SubscribersExportButton />
        <button
          type="button"
          onClick={onCreateAdmin}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90"
        >
          Crear administrador
        </button>
      </div>
    </div>
  );
}
