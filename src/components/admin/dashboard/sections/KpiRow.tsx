import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { kpiItems } from '../mockData';

export function KpiRow() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiItems.map((kpi) => {
        const up = kpi.delta.direction === 'up';
        return (
          <div
            key={kpi.id}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              {kpi.value}
            </p>
            <p
              className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
                up ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {up ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {kpi.delta.value}% vs periodo anterior
            </p>
          </div>
        );
      })}
    </div>
  );
}
