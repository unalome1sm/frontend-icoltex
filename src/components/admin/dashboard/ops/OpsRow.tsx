import Link from 'next/link';
import type { LowStockState } from '../useLowStock';
import { LowStockTable } from './LowStockTable';
import { PendingOrdersList } from './PendingOrdersList';
import { salesHref } from '../dashboardApi';
import type { DashboardOrdersState } from '../useDashboardOrders';

export function OpsRow({
  lowStock,
  orders,
}: {
  lowStock: LowStockState;
  orders: DashboardOrdersState;
}) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Pedidos por atender</h2>
          <Link href={salesHref(orders.period)} className="text-xs font-medium text-brand hover:underline">
            Ver todos
          </Link>
        </div>
        <PendingOrdersList orders={orders} />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Se acaban primero</h2>
          <Link
            href="/admin/inventario"
            className="text-xs font-medium text-brand hover:underline"
          >
            Ver todos
          </Link>
        </div>
        <LowStockTable lowStock={lowStock} />
      </section>
    </div>
  );
}
