'use client';

import { Search } from 'lucide-react';
import type { SalesTab } from '../salesApi';

type Counts = Record<SalesTab, number>;

const PRIMARY_TABS: { id: SalesTab; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'pending_payment', label: 'Pago pendiente' },
  { id: 'to_prepare', label: 'Por preparar' },
  { id: 'ready_to_ship', label: 'Por enviar' },
  { id: 'shipped', label: 'En camino' },
];

const MORE_TABS: { id: SalesTab; label: string }[] = [
  { id: 'delivered', label: 'Entregado' },
  { id: 'canceled', label: 'Cancelado' },
];

function formatCount(n: number) {
  return new Intl.NumberFormat('es-CO').format(n);
}

export function SalesToolbar({
  tab,
  onTabChange,
  counts,
  q,
  onQChange,
  ciudad,
  onCiudadChange,
  cities,
}: {
  tab: SalesTab;
  onTabChange: (t: SalesTab) => void;
  counts: Counts;
  q: string;
  onQChange: (v: string) => void;
  ciudad: string;
  onCiudadChange: (v: string) => void;
  cities: string[];
}) {
  const moreActive = MORE_TABS.some((t) => t.id === tab);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-end gap-1 border-b border-slate-100">
        {PRIMARY_TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onTabChange(t.id)}
              className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition ${
                active
                  ? 'border-brand text-brand'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {t.label}{' '}
              <span className={active ? 'text-brand' : 'text-slate-400'}>
                {formatCount(counts[t.id] ?? 0)}
              </span>
            </button>
          );
        })}
        <div className="relative -mb-px">
          <select
            value={moreActive ? tab : ''}
            onChange={(e) => {
              const v = e.target.value as SalesTab;
              if (v) onTabChange(v);
            }}
            className={`border-b-2 bg-transparent px-3 py-2 text-sm font-medium outline-none ${
              moreActive
                ? 'border-brand text-brand'
                : 'border-transparent text-slate-500'
            }`}
            aria-label="Más estados"
          >
            <option value="">Más</option>
            {MORE_TABS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label} ({formatCount(counts[t.id] ?? 0)})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => onQChange(e.target.value)}
            placeholder="Buscar pedido o cliente"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-brand/30"
          />
        </div>
        <select
          value={ciudad}
          onChange={(e) => onCiudadChange(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-brand/30"
          aria-label="Ciudad"
        >
          <option value="">Todas las ciudades</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
