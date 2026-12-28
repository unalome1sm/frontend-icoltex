import { CheckCircle2 } from 'lucide-react';
import { formatSyncCount, formatSyncDate, type CatalogVitrinaSyncResult } from '../syncApi';

export function SyncResultCard({ result }: { result: CatalogVitrinaSyncResult }) {
  const metrics = [
    { label: 'Grupos sincronizados', value: result.upserted ?? result.totalFetched },
    { label: 'Variantes', value: result.variantCount },
    { label: 'Grupos con imagen', value: result.groupsWithImages },
    { label: 'Productos con medidas actualizadas', value: result.productsUpdatedWithDims },
    { label: 'Grupos retirados', value: result.removed },
  ];

  return (
    <section role="status" className="rounded-xl border border-emerald-200 bg-white">
      <div className="flex items-start gap-3 rounded-t-xl bg-emerald-50 px-5 py-4">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
        <div>
          <h2 className="text-sm font-semibold text-emerald-900">Sincronización completada</h2>
          <p className="mt-0.5 text-xs text-emerald-800">{formatSyncDate(result.syncedAt)}</p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-4 p-5 @xl:grid-cols-3 @4xl:grid-cols-5">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="text-xs text-slate-500">{metric.label}</dt>
            <dd className="mt-1 text-xl font-semibold tabular-nums text-slate-900">
              {Number.isFinite(metric.value) ? formatSyncCount(metric.value) : '—'}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
