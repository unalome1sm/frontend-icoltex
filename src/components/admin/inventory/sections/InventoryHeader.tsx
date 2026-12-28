import { SapSyncChip } from '@/components/admin/shared';

export function InventoryHeader({
  lastSyncedAt,
}: {
  lastSyncedAt?: string | null;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Inventario</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Precios, fotos y existencias vienen de SAP. Aquí solo se consultan.
        </p>
      </div>
      <SapSyncChip lastSyncedAt={lastSyncedAt} />
    </div>
  );
}
