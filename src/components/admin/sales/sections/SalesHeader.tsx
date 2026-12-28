'use client';

import type { SalesPeriod } from '../salesApi';

export function SalesHeader({
  totalInPeriod,
  period,
  onPeriodChange,
  onExport,
  exporting,
}: {
  totalInPeriod: number;
  period: SalesPeriod;
  onPeriodChange: (p: SalesPeriod) => void;
  onExport: () => void;
  exporting: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Ventas</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          {new Intl.NumberFormat('es-CO').format(totalInPeriod)} pedidos en el periodo
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={period}
          onChange={(e) => onPeriodChange(e.target.value as SalesPeriod)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-brand/30"
          aria-label="Periodo"
        >
          <option value="7d">Últimos 7 días</option>
          <option value="30d">Últimos 30 días</option>
          <option value="90d">Últimos 90 días</option>
        </select>
        <button
          type="button"
          onClick={onExport}
          disabled={exporting}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {exporting ? 'Exportando…' : 'Exportar'}
        </button>
      </div>
    </div>
  );
}
