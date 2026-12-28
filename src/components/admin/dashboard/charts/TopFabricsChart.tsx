'use client';

import { useEffect, useState } from 'react';
import { fetchDashboardTopFabrics, type DashboardTopFabric } from '../dashboardApi';

type TopFabricsState = { period: string; fabrics: DashboardTopFabric[]; error: string };

function formatMeters(value: number) {
  return `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(value)} m`;
}

export function TopFabricsChart({ period }: { period: string }) {
  const [state, setState] = useState<TopFabricsState | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchDashboardTopFabrics(period)
      .then((data) => {
        if (!cancelled) setState({ period, fabrics: data.fabrics, error: '' });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            period,
            fabrics: [],
            error: err instanceof Error ? err.message : 'Error al cargar las telas más vendidas',
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [period]);

  const current = state?.period === period ? state : null;

  if (!current) {
    return (
      <div className="space-y-5" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-6 animate-pulse rounded bg-slate-100" />
        ))}
      </div>
    );
  }
  if (current.error) {
    return (
      <p role="alert" className="flex h-60 items-center justify-center text-center text-sm text-red-600">
        {current.error}
      </p>
    );
  }
  if (!current.fabrics.length) {
    return (
      <p className="flex h-60 items-center justify-center text-center text-sm text-slate-500">
        No hay telas vendidas en este periodo.
      </p>
    );
  }

  const max = Math.max(...current.fabrics.map((f) => f.meters), 1);

  return (
    <ul className="space-y-3">
      {current.fabrics.map((fabric, i) => (
        <li key={`${fabric.name}-${i}`}>
          <div className="mb-1 flex items-center justify-between gap-3 text-sm">
            <span className="truncate font-medium text-slate-700" title={fabric.name}>
              {fabric.name}
            </span>
            <span className="shrink-0 tabular-nums text-slate-500">{formatMeters(fabric.meters)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${(fabric.meters / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
