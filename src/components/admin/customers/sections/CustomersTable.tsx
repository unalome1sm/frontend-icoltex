import type { AdminCustomerRow } from '../customersApi';

function formatPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

export function CustomersTable({
  rows,
  loading,
  selectedEmail,
  onSelect,
  page,
  totalPages,
  total,
  limit,
  onPageChange,
}: {
  rows: AdminCustomerRow[];
  loading: boolean;
  selectedEmail: string | null;
  onSelect: (email: string) => void;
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
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-500">
              <th className="px-4 py-3 font-medium">Cliente</th>
              <th className="px-4 py-3 font-medium">Documento</th>
              <th className="px-4 py-3 font-medium">Ciudad</th>
              <th className="px-4 py-3 font-medium">Pedidos</th>
              <th className="px-4 py-3 font-medium">Total aprobado</th>
              <th className="px-4 py-3 font-medium">Última compra</th>
              <th className="px-4 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {loading && rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                  Cargando clientes…
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                  No hay compradores con estos filtros.
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const selected = selectedEmail === row.email;
              return (
                <tr
                  key={row.email}
                  onClick={() => onSelect(row.email)}
                  className={`cursor-pointer border-b border-slate-50 last:border-0 transition ${
                    selected ? 'bg-brand/5' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{row.name || '—'}</p>
                    <p className="text-xs text-slate-500">{row.email}</p>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {row.document ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{row.city ?? '—'}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {row.orderCount}
                  </td>
                  <td className="px-4 py-3 tabular-nums font-medium text-slate-900">
                    {formatPesos(row.approvedTotalPesos)}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatDate(row.lastOrderAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                          row.hasAccount
                            ? 'bg-sky-50 text-sky-700 ring-sky-200'
                            : 'bg-slate-100 text-slate-600 ring-slate-200'
                        }`}
                      >
                        {row.hasAccount ? 'Cuenta' : 'Invitado'}
                      </span>
                      {row.isAdmin && (
                        <span className="inline-flex rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand ring-1 ring-inset ring-brand/20">
                          Admin
                        </span>
                      )}
                    </div>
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
