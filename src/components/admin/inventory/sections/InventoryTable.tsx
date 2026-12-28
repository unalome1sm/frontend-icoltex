import { AdminCatalogGroupThumbnail } from '@/components/admin/catalog';
import type { InventoryRow } from '../inventoryApi';

function formatPesos(value: number | null) {
  if (value == null) return '—';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatMeters(value: number) {
  return `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(value)} m`;
}

function formatDays(days: number | null) {
  if (days == null) return '—';
  if (days < 1) return '< 1 día';
  if (days === 1) return '1 día';
  return `${Math.round(days)} días`;
}

const STATUS_UI = {
  out: {
    label: 'Agotado',
    className: 'bg-red-50 text-red-700 ring-red-200',
    dot: 'bg-red-500',
  },
  low: {
    label: 'Por acabar',
    className: 'bg-amber-50 text-amber-700 ring-amber-200',
    dot: 'bg-amber-500',
  },
  ok: {
    label: 'En stock',
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    dot: 'bg-emerald-500',
  },
} as const;

export function InventoryTable({
  rows,
  loading,
  replenishCount,
  page,
  totalPages,
  onPageChange,
  selectedCodigo,
  onSelect,
}: {
  rows: InventoryRow[];
  loading: boolean;
  replenishCount: number;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  selectedCodigo: string | null;
  onSelect: (codigo: string) => void;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-500">
              <th className="px-4 py-3 font-medium">Tela y color</th>
              <th className="px-4 py-3 font-medium">Referencia</th>
              <th className="px-4 py-3 font-medium">Clase</th>
              <th className="px-4 py-3 font-medium">Precio por metro</th>
              <th className="px-4 py-3 font-medium">Disponible</th>
              <th className="px-4 py-3 font-medium">Venta semanal</th>
              <th className="px-4 py-3 font-medium">Alcanza para</th>
              <th className="px-4 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {loading && rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                  Cargando inventario…
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                  No hay colores con estos filtros.
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const ui = STATUS_UI[row.status];
              const selected = selectedCodigo === row.codigo;
              return (
                <tr
                  key={row.id}
                  onClick={() => onSelect(row.codigo)}
                  className={`cursor-pointer border-b border-slate-50 last:border-0 transition ${
                    selected ? 'bg-brand/5' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <AdminCatalogGroupThumbnail
                        url={row.imageUrl ?? undefined}
                        alt={`${row.fabric} ${row.color}`}
                      />
                      <div>
                        <p className="font-medium text-slate-900">{row.fabric}</p>
                        <p className="text-xs text-slate-500">{row.color}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {row.codigo}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{row.clase ?? '—'}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {formatPesos(row.precio)}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {formatMeters(row.stock)}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {formatMeters(row.weeklySalesMeters)}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {formatDays(row.daysCover)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${ui.className}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${ui.dot}`} />
                      {ui.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3">
        <p className="text-sm text-slate-600">
          {new Intl.NumberFormat('es-CO').format(replenishCount)} colores por reponer
        </p>
        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => onPageChange(page - 1)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 disabled:opacity-40"
            >
              Anterior
            </button>
            <span className="text-xs text-slate-500">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => onPageChange(page + 1)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
