import { AdminSales } from '@/components/admin/sales';
import type { SalesPeriod, SalesTab } from '@/components/admin/sales/salesApi';

const PERIODS: SalesPeriod[] = ['7d', '30d', '90d'];
const TABS: SalesTab[] = [
  'all',
  'pending_payment',
  'to_prepare',
  'ready_to_ship',
  'shipped',
  'delivered',
  'canceled',
];

function pick<T extends string>(value: unknown, allowed: T[], fallback: T): T {
  return typeof value === 'string' && allowed.includes(value as T) ? (value as T) : fallback;
}

export default async function AdminVentasPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const period = pick(params.period, PERIODS, '30d');
  const tab = pick(params.tab, TABS, 'all');
  const order = typeof params.order === 'string' ? params.order.trim() : '';
  return (
    <AdminSales
      key={`${period}-${tab}-${order}`}
      initialPeriod={period}
      initialTab={tab}
      initialOrder={order || undefined}
    />
  );
}
