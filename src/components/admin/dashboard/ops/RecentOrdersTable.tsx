import Link from 'next/link';
import {
  recentOrders,
  recentOrderStatusClass,
  recentOrderStatusLabel,
} from '../mockData';

export function RecentOrdersTable() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Últimos pedidos</h2>
        <Link href="/admin/ventas" className="text-xs font-medium text-brand hover:underline">
          Ver todos
        </Link>
      </div>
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
            {recentOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-slate-50 last:border-0"
              >
                <td className="py-3 font-medium text-slate-900">{order.reference}</td>
                <td className="py-3 text-slate-600">{order.dateLabel}</td>
                <td className="py-3">
                  <p className="text-slate-900">{order.customer}</p>
                  <p className="text-xs text-slate-500">{order.city}</p>
                </td>
                <td className="py-3 tabular-nums text-slate-700">{order.meters} m</td>
                <td className="py-3 tabular-nums font-medium text-slate-900">
                  {order.totalLabel}
                </td>
                <td className="py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${recentOrderStatusClass[order.status]}`}
                  >
                    {recentOrderStatusLabel[order.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
