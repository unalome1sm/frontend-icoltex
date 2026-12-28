import { SapSyncChip } from '@/components/admin/shared';

export function SyncHeader({
  lastSyncedAt,
  loading,
}: {
  lastSyncedAt?: string | null;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 @2xl:flex-row @2xl:items-start @2xl:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Sincronización SAP</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Mantén al día el catálogo de la tienda con la información de SAP.
        </p>
      </div>
      <div className="shrink-0">
        {loading ? (
          <div className="h-7 w-44 animate-pulse rounded-full bg-slate-200" aria-hidden />
        ) : (
          <SapSyncChip lastSyncedAt={lastSyncedAt} />
        )}
      </div>
    </div>
  );
}
