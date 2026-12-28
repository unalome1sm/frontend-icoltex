import {
  UI_STATUS_CLASS,
  UI_STATUS_LABEL,
  type AdminOrderListRow,
} from '../salesApi';

function formatPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

function formatMeters(value: number) {
  return `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(value)} m`;
}

export function SalesTable({
  rows,
  loading,
  selectedReference,
  onSelect,
  page,
  totalPages,
  total,
  limit,
  onPageChange,
}: {
  rows: AdminOrderListRow[];
  loading: boolean;
  selectedReference: string | null;
  onSelect: (reference: string) => void;
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}) {
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-500">
              <th className="px-4 py-3 font-medium">Pedido</th>
              <th className="px-4 py-3 font-medium">Cliente</th>
              <th className="px-4 py-3 font-medium">Metros</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {loading && rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                  Cargando ventas…
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                  No hay pedidos con estos filtros.
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const selected = selectedReference === row.reference;
              return (
                <tr
                  key={row.reference}
                  onClick={() => onSelect(row.reference)}
                  className={`cursor-pointer border-b border-slate-50 last:border-0 transition ${
                    selected ? 'bg-brand/5' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{row.reference}</p>
                    <p className="text-xs text-slate-500">{formatDate(row.createdAt)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-900">{row.customerName}</p>
                    <p className="text-xs text-slate-500">{row.city || '—'}</p>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {formatMeters(row.totalMeters)}
                  </td>
                  <td className="px-4 py-3 tabular-nums font-medium text-slate-900">
                    {formatPesos(row.totalPesos)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${UI_STATUS_CLASS[row.uiStatus]}`}
                    >
                      {UI_STATUS_LABEL[row.uiStatus]}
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
          {from} a {to} de {new Intl.NumberFormat('es-CO').format(total)}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1 || loading}
            onClick={() => onPageChange(page - 1)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 disabled:opacity-40"
          >
            Anterior
          </button>
          <button
            type="button"
            disabled={page >= totalPages || loading}
            onClick={() => onPageChange(page + 1)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 disabled:opacity-40"
          >
            Siguiente
          </button>
        </div>
      </div>
    </section>
  );
}
