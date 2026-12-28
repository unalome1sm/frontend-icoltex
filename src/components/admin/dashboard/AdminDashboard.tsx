'use client';

import { useState } from 'react';
import { ChartsRow } from './charts/ChartsRow';
import { DashboardHeader } from './sections/DashboardHeader';
import { InventoryAlert } from './sections/InventoryAlert';
import { KpiRow } from './sections/KpiRow';
import { OpsRow } from './ops/OpsRow';
import { RecentOrdersTable } from './ops/RecentOrdersTable';
import { useDashboardOrders } from './useDashboardOrders';
import { useLowStock } from './useLowStock';

export function AdminDashboard() {
  const [period, setPeriod] = useState('30d');
  const lowStock = useLowStock();
  const orders = useDashboardOrders(period);

  return (
    <div className="space-y-5">
      <DashboardHeader period={period} onPeriodChange={setPeriod} />
      <InventoryAlert lowStock={lowStock} />
      <KpiRow period={period} />
      <ChartsRow period={period} />
      <OpsRow lowStock={lowStock} orders={orders} />
      <RecentOrdersTable orders={orders} />
    </div>
  );
}
