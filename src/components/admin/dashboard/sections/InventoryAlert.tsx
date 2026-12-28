'use client';

import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import type { InventoryRow } from '@/components/admin/inventory/inventoryApi';
import type { LowStockState } from '../useLowStock';

const REPLENISH_HINT = 'Revisa el inventario para priorizar reposición.';

function formatCount(value: number) {
  return new Intl.NumberFormat('es-CO').format(value);
}

function colorsLabel(value: number) {
  return `${formatCount(value)} ${value === 1 ? 'color' : 'colores'}`;
}

function buildTitle(out: number, low: number): string {
  const outLabel = `${colorsLabel(out)} ${out === 1 ? 'agotado' : 'agotados'}`;
  if (out > 0 && low > 0) return `${outLabel} y ${formatCount(low)} con poco metraje`;
  if (out > 0) return outLabel;
  return `${colorsLabel(low)} con poco metraje`;
}

function describeRow(row: InventoryRow): string {
  const name = [row.fabric, row.color].map((part) => part.trim()).filter(Boolean).join(' ');
  if (row.daysCover != null) {
    const days = Math.round(row.daysCover);
    const cover =
      row.daysCover < 1 ? 'menos de 1 día' : days === 1 ? '1 día' : `${days} días`;
    return `${name} (se agota en ${cover})`;
  }
  const meters = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(row.stock);
  return `${name} (${meters} m disponibles)`;
}

function buildDetail(rows: InventoryRow[]): string {
  const urgent = rows.slice(0, 2).map(describeRow);
  if (!urgent.length) return REPLENISH_HINT;
  return `Prioridad: ${urgent.join(' y ')}. ${REPLENISH_HINT}`;
}

export function InventoryAlert({ lowStock }: { lowStock: LowStockState }) {
  const { data, failed } = lowStock;

  if (failed) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
        No se pudo consultar el estado del inventario.
      </p>
    );
  }

  if (!data) return null;
  const { out, low } = data.counts;
  if (out <= 0 && low <= 0) return null;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-red-100 bg-red-50/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{buildTitle(out, low)}</p>
          <p className="mt-0.5 text-sm text-slate-600">{buildDetail(low > 0 ? data.rows : [])}</p>
        </div>
      </div>
      <Link
        href="/admin/inventario"
        className="inline-flex shrink-0 items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/90"
      >
        Revisar inventario
      </Link>
    </div>
  );
}
