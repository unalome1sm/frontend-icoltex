'use client';

import { useEffect, useState } from 'react';
import {
  fetchInventory,
  readInventoryThreshold,
  type InventoryListResponse,
} from '@/components/admin/inventory/inventoryApi';

export type LowStockState = {
  data: InventoryListResponse | null;
  failed: boolean;
};

export function useLowStock(): LowStockState {
  const [state, setState] = useState<LowStockState>({ data: null, failed: false });

  useEffect(() => {
    let cancelled = false;
    fetchInventory({
      status: 'low',
      sort: 'days_asc',
      threshold: readInventoryThreshold(),
      limit: 5,
    })
      .then((data) => {
        if (!cancelled) setState({ data, failed: false });
      })
      .catch(() => {
        if (!cancelled) setState({ data: null, failed: true });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
