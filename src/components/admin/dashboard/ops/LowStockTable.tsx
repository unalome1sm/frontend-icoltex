import { AdminCatalogGroupThumbnail } from '@/components/admin/catalog';
import type { LowStockState } from '../useLowStock';

function formatMeters(value: number) {
  return `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(value)} m`;
}

function formatDays(days: number | null) {
  if (days == null) return '—';
  if (days < 1) return '< 1 día';
  const rounded = Math.round(days);
  return rounded === 1 ? '1 día' : `${rounded} días`;
}

export function LowStockTable({ lowStock }: { lowStock: LowStockState }) {
  const { data, failed } = lowStock;

  if (failed) {
    return (
      <p role="alert" className="flex h-60 items-center justify-center text-sm text-red-600">
        No se pudo consultar el inventario.
      </p>
    );
  }
  if (!data) {
    return (
      <div className="space-y-3" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-12 animate-pulse rounded bg-slate-100" />
        ))}
      </div>
    );
  }
  if (!data.rows.length) {
    return (
      <p className="flex h-60 items-center justify-center text-sm text-slate-500">
        No hay colores con poco metraje.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-xs text-slate-500">
            <th className="pb-2 font-medium">Tela y color</th>
            <th className="pb-2 font-medium">Disponible</th>
            <th className="pb-2 font-medium">Alcanza para</th>
            <th className="pb-2 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row) => (
            <tr key={row.id} className="border-b border-slate-50 last:border-0">
              <td className="py-2.5 pr-3">
                <div className="flex items-center gap-2">
                  <AdminCatalogGroupThumbnail
                    url={row.imageUrl ?? undefined}
                    alt={`${row.fabric} ${row.color}`}
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900">{row.fabric}</p>
                    <p className="text-xs text-slate-500">
                      {[row.color, row.codigo].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                </div>
              </td>
              <td className="py-2.5 pr-3 tabular-nums text-slate-700">{formatMeters(row.stock)}</td>
              <td className="py-2.5 pr-3 text-slate-700">{formatDays(row.daysCover)}</td>
              <td className="py-2.5">
                <span className="inline-flex whitespace-nowrap rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
                  Poco metraje
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
