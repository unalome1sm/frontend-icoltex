'use client';

import { SapSyncChip } from '@/components/admin/shared';

function formatTodayLong() {
  return new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

export function DashboardHeader({
  period,
  onPeriodChange,
}: {
  period: string;
  onPeriodChange: (value: string) => void;
}) {
  const dateLabel = formatTodayLong();
  const capitalized = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
        <p className="mt-0.5 text-sm text-slate-500">{capitalized}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <SapSyncChip />
        <select
          value={period}
          onChange={(e) => onPeriodChange(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-brand/30"
          aria-label="Periodo"
        >
          <option value="30d">Últimos 30 días</option>
          <option value="7d">Últimos 7 días</option>
          <option value="90d">Últimos 90 días</option>
        </select>
      </div>
    </div>
  );
}
