import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { SalesTab } from '@/components/admin/sales/salesApi';
import { salesHref } from '../dashboardApi';
import type { DashboardOrdersState } from '../useDashboardOrders';

const BUCKETS: Array<{ tab: SalesTab; label: string }> = [
  { tab: 'to_prepare', label: 'Por preparar' },
  { tab: 'ready_to_ship', label: 'Por enviar' },
  { tab: 'pending_payment', label: 'Pago pendiente' },
  { tab: 'shipped', label: 'En camino' },
];

export function PendingOrdersList({ orders }: { orders: DashboardOrdersState }) {
  const { period, data, error } = orders;

  if (error) {
    return (
      <p role="alert" className="flex h-44 items-center justify-center text-sm text-red-600">
        {error}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {BUCKETS.map((bucket) => (
        <li key={bucket.tab}>
          <Link
            href={salesHref(period, bucket.tab)}
            className="flex items-center justify-between py-3 text-sm transition hover:bg-slate-50 -mx-1 px-1 rounded-lg"
          >
            <span className="text-slate-700">{bucket.label}</span>
            <span className="inline-flex items-center gap-2 font-semibold tabular-nums text-slate-900">
              {data ? (
                new Intl.NumberFormat('es-CO').format(data.counts[bucket.tab] ?? 0)
              ) : (
                <span className="h-4 w-6 animate-pulse rounded bg-slate-100" aria-hidden />
              )}
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
