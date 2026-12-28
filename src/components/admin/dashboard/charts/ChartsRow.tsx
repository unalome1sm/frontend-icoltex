'use client';

import Link from 'next/link';
import { SalesByDayChart } from './SalesByDayChart';
import { TopFabricsChart } from './TopFabricsChart';

export function ChartsRow({ period }: { period: string }) {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <section className="rounded-xl border border-slate-200 bg-white p-4 xl:col-span-2">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Ventas por día</h2>
          <Link href="/admin/ventas" className="text-xs font-medium text-brand hover:underline">
            Ver ventas
          </Link>
        </div>
        <SalesByDayChart period={period} />
      </section>
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Telas más vendidas</h2>
          <Link href="/admin/ventas" className="text-xs font-medium text-brand hover:underline">
            Ver todos
          </Link>
        </div>
        <TopFabricsChart period={period} />
      </section>
    </div>
  );
}
