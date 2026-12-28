'use client';

import { useEffect, useState } from 'react';
import {
  fetchAdminOrders,
  type AdminOrdersListResponse,
  type SalesPeriod,
} from '@/components/admin/sales/salesApi';

export type DashboardOrdersState = {
  period: string;
  data: AdminOrdersListResponse | null;
  error: string;
};

export function useDashboardOrders(period: string): DashboardOrdersState {
  const [state, setState] = useState<DashboardOrdersState | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAdminOrders({ period: period as SalesPeriod, limit: 5 })
      .then((data) => {
        if (!cancelled) setState({ period, data, error: '' });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            period,
            data: null,
            error: err instanceof Error ? err.message : 'Error al cargar los pedidos',
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [period]);

  return state?.period === period ? state : { period, data: null, error: '' };
}
