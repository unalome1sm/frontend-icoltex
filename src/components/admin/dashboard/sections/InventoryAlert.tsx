import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { inventoryAlert } from '../mockData';

export function InventoryAlert() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-red-100 bg-red-50/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{inventoryAlert.title}</p>
          <p className="mt-0.5 text-sm text-slate-600">{inventoryAlert.detail}</p>
        </div>
      </div>
      <Link
        href="/admin/inventario"
        className="inline-flex shrink-0 items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/90"
      >
        Revisar inventario
      </Link>
    </div>
  );
}
