import Link from 'next/link';
import { UI_STATUS_CLASS, UI_STATUS_LABEL } from '@/components/admin/sales/salesApi';
import { salesHref } from '../dashboardApi';
import type { DashboardOrdersState } from '../useDashboardOrders';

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
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

function formatMeters(value: number) {
  return `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(value)} m`;
}

function RecentOrdersBody({ orders }: { orders: DashboardOrdersState }) {
  const { period, data, error } = orders;

  if (error) {
    return (
      <p role="alert" className="flex h-40 items-center justify-center text-sm text-red-600">
        {error}
      </p>
    );
  }
  if (!data) {
    return (
      <div className="space-y-3" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-10 animate-pulse rounded bg-slate-100" />
        ))}
      </div>
    );
  }
  if (!data.rows.length) {
    return (
      <p className="flex h-40 items-center justify-center text-sm text-slate-500">
        No hay pedidos en este periodo.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-xs text-slate-500">
            <th className="pb-2 font-medium">Pedido</th>
            <th className="pb-2 font-medium">Fecha</th>
            <th className="pb-2 font-medium">Cliente</th>
            <th className="pb-2 font-medium">Volumen</th>
            <th className="pb-2 font-medium">Total</th>
            <th className="pb-2 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          {data.rows.map((order) => (
            <tr key={order.reference} className="border-b border-slate-50 last:border-0">
              <td className="py-3 pr-3 font-medium text-slate-900">
                <Link
                  href={salesHref(period, 'all', order.reference)}
                  className="hover:text-brand hover:underline"
                >
                  {order.reference}
                </Link>
              </td>
              <td className="py-3 pr-3 text-slate-600">{formatDate(order.createdAt)}</td>
              <td className="py-3 pr-3">
                <p className="text-slate-900">{order.customerName}</p>
                <p className="text-xs text-slate-500">{order.city}</p>
              </td>
              <td className="py-3 pr-3 tabular-nums text-slate-700">
                {formatMeters(order.totalMeters)}
              </td>
              <td className="py-3 pr-3 tabular-nums font-medium text-slate-900">
                {formatPesos(order.totalPesos)}
              </td>
              <td className="py-3">
                <span
                  className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${UI_STATUS_CLASS[order.uiStatus]}`}
                >
                  {UI_STATUS_LABEL[order.uiStatus]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RecentOrdersTable({ orders }: { orders: DashboardOrdersState }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Últimos pedidos</h2>
        <Link href={salesHref(orders.period)} className="text-xs font-medium text-brand hover:underline">
          Ver todos
        </Link>
      </div>
      <RecentOrdersBody orders={orders} />
    </section>
  );
}
