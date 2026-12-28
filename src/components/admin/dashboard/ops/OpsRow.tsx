import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import {
  lowStockRows,
  orderBuckets,
  stockStatusClass,
  stockStatusLabel,
} from '../mockData';

export function OpsRow() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Pedidos por atender</h2>
          <Link href="/admin/ventas" className="text-xs font-medium text-brand hover:underline">
            Ver todos
          </Link>
        </div>
        <ul className="divide-y divide-slate-100">
          {orderBuckets.map((bucket) => (
            <li key={bucket.id}>
              <Link
                href={bucket.href}
                className="flex items-center justify-between py-3 text-sm transition hover:bg-slate-50 -mx-1 px-1 rounded-lg"
              >
                <span className="text-slate-700">{bucket.label}</span>
                <span className="inline-flex items-center gap-2 font-semibold text-slate-900">
                  {bucket.count}
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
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
              {lowStockRows.map((row) => (
                <tr key={row.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-8 w-8 shrink-0 rounded-md border border-slate-200"
                        style={{ backgroundColor: row.swatchHex }}
                        aria-hidden
                      />
                      <div>
                        <p className="font-medium text-slate-900">{row.fabric}</p>
                        <p className="text-xs text-slate-500">{row.color}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 tabular-nums text-slate-700">
                    {row.availableMeters} m
                  </td>
                  <td className="py-2.5 text-slate-700">
                    {row.daysLeft == null ? '—' : `${row.daysLeft} días`}
                  </td>
                  <td className="py-2.5">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${stockStatusClass[row.status]}`}
                    >
                      {stockStatusLabel[row.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
