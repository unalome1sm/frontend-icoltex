import { apiFetch } from '@/lib/api';
import type { SalesTab } from '@/components/admin/sales/salesApi';

export function salesHref(period: string, tab: SalesTab = 'all', order?: string) {
  const qs = new URLSearchParams({ period });
  if (tab !== 'all') qs.set('tab', tab);
  if (order) qs.set('order', order);
  return `/admin/ventas?${qs.toString()}`;
}

export type DashboardKpi = {
  value: number;
  previous: number;
  deltaPct: number | null;
};

export type DashboardKpis = {
  period: string;
  sales: DashboardKpi;
  orders: DashboardKpi;
  meters: DashboardKpi;
  averageOrder: DashboardKpi;
};

export type DashboardSalesDay = {
  date: string;
  sales: number;
  orders: number;
};

export type DashboardSalesByDay = {
  period: string;
  days: DashboardSalesDay[];
};

export async function fetchDashboardSalesByDay(period: string): Promise<DashboardSalesByDay> {
  return apiFetch<DashboardSalesByDay>(
    `/api/admin/dashboard/sales-by-day?period=${encodeURIComponent(period)}`
  );
}

export type DashboardTopFabric = {
  name: string;
  meters: number;
};

export type DashboardTopFabrics = {
  period: string;
  fabrics: DashboardTopFabric[];
};

export async function fetchDashboardTopFabrics(period: string): Promise<DashboardTopFabrics> {
  return apiFetch<DashboardTopFabrics>(
    `/api/admin/dashboard/top-fabrics?period=${encodeURIComponent(period)}`
  );
}

export async function fetchDashboardKpis(period: string): Promise<DashboardKpis> {
  return apiFetch<DashboardKpis>(
    `/api/admin/dashboard/kpis?period=${encodeURIComponent(period)}`
  );
}
