'use client';

import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { fetchDashboardKpis, type DashboardKpis } from '../dashboardApi';

function formatPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(value);
}

const KPI_CARDS: Array<{
  id: Exclude<keyof DashboardKpis, 'period'>;
  label: string;
  format: (value: number) => string;
}> = [
  { id: 'sales', label: 'Ventas', format: formatPesos },
  { id: 'orders', label: 'Pedidos', format: formatNumber },
  { id: 'meters', label: 'Metros vendidos', format: (v) => `${formatNumber(v)} m` },
  { id: 'averageOrder', label: 'Valor promedio por pedido', format: formatPesos },
];

function KpiDelta({ deltaPct }: { deltaPct: number | null }) {
  if (deltaPct == null) {
    return <p className="mt-2 text-xs text-slate-400">Sin datos del periodo anterior</p>;
  }
  const Icon = deltaPct > 0 ? ArrowUpRight : deltaPct < 0 ? ArrowDownRight : Minus;
  const tone =
    deltaPct > 0 ? 'text-emerald-600' : deltaPct < 0 ? 'text-red-600' : 'text-slate-500';
  return (
    <p className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${tone}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {formatNumber(Math.abs(deltaPct))}% vs periodo anterior
    </p>
  );
}

type KpiState = { period: string; data: DashboardKpis | null; error: string };

export function KpiRow({ period }: { period: string }) {
  const [state, setState] = useState<KpiState | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchDashboardKpis(period)
      .then((data) => {
        if (!cancelled) setState({ period, data, error: '' });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            period,
            data: null,
            error: err instanceof Error ? err.message : 'Error al cargar los indicadores',
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [period]);

  const current = state?.period === period ? state : null;

  if (current?.error) {
    return (
      <p role="alert" className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
        {current.error}
      </p>
    );
  }

  const data = current?.data;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {KPI_CARDS.map((card) => {
        const kpi = data?.[card.id];
        return (
          <div key={card.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">{card.label}</p>
            {kpi ? (
              <>
                <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-slate-900">
                  {card.format(kpi.value)}
                </p>
                <KpiDelta deltaPct={kpi.deltaPct} />
              </>
            ) : (
              <div className="mt-3 space-y-2" aria-hidden>
                <div className="h-7 w-28 max-w-full animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-36 max-w-full animate-pulse rounded bg-slate-100" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
