'use client';

import { Search } from 'lucide-react';
import type {
  InventorySort,
  InventoryStatusFilter,
} from '../inventoryApi';

type Counts = {
  replenish: number;
  out: number;
  low: number;
  inStock: number;
  all: number;
};

const TABS: { id: InventoryStatusFilter; label: string; countKey: keyof Counts }[] = [
  { id: 'replenish', label: 'Por reponer', countKey: 'replenish' },
  { id: 'out', label: 'Agotados', countKey: 'out' },
  { id: 'low', label: 'Por acabar', countKey: 'low' },
  { id: 'in_stock', label: 'En stock', countKey: 'inStock' },
  { id: 'all', label: 'Todos', countKey: 'all' },
];

function formatCount(n: number) {
  return new Intl.NumberFormat('es-CO').format(n);
}

export function InventoryToolbar({
  status,
  onStatusChange,
  counts,
  q,
  onQChange,
  clase,
  onClaseChange,
  clases,
  sort,
  onSortChange,
  threshold,
  onChangeThreshold,
}: {
  status: InventoryStatusFilter;
  onStatusChange: (s: InventoryStatusFilter) => void;
  counts: Counts;
  q: string;
  onQChange: (v: string) => void;
  clase: string;
  onClaseChange: (v: string) => void;
  clases: string[];
  sort: InventorySort;
  onSortChange: (v: InventorySort) => void;
  threshold: number;
  onChangeThreshold: () => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-end gap-1 border-b border-slate-100">
        {TABS.map((tab) => {
          const active = status === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onStatusChange(tab.id)}
              className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition ${
                active
                  ? 'border-brand text-brand'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}{' '}
              <span className={active ? 'text-brand' : 'text-slate-400'}>
                {formatCount(counts[tab.countKey])}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => onQChange(e.target.value)}
              placeholder="Buscar tela, color o referencia"
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>
          <select
            value={clase}
            onChange={(e) => onClaseChange(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-brand/30"
            aria-label="Clase"
          >
            <option value="">Todas las clases</option>
            {clases.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as InventorySort)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-brand/30"
            aria-label="Orden"
          >
            <option value="days_asc">Menos días primero</option>
            <option value="stock_asc">Menos stock primero</option>
            <option value="stock_desc">Más stock primero</option>
            <option value="name_asc">Nombre A–Z</option>
          </select>
        </div>
        <p className="shrink-0 text-sm text-slate-600">
          Avisar con menos de {threshold} m{' '}
          <button
            type="button"
            onClick={onChangeThreshold}
            className="font-medium text-brand hover:underline"
          >
            Cambiar
          </button>
        </p>
      </div>
    </div>
  );
}
