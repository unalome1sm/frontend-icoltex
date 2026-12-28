'use client';

import type { ReactNode } from 'react';
import { Loader2, X } from 'lucide-react';
import { AdminCatalogGroupThumbnail } from '@/components/admin/catalog';
import type {
  InventoryDetail,
  InventoryLiveStock,
  InventoryRowStatus,
} from '../inventoryApi';

function formatPesos(value: number | null) {
  if (value == null) return '—';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNum(value: number | null, suffix = '') {
  if (value == null) return '—';
  return `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 3 }).format(value)}${suffix}`;
}

function formatDays(days: number | null) {
  if (days == null) return '—';
  if (days < 1) return '< 1 día';
  if (days === 1) return '1 día';
  return `${Math.round(days)} días`;
}

const STATUS_UI: Record<
  InventoryRowStatus,
  { label: string; className: string; dot: string }
> = {
  out: {
    label: 'Agotado',
    className: 'bg-red-50 text-red-700 ring-red-200',
    dot: 'bg-red-500',
  },
  low: {
    label: 'Por acabar',
    className: 'bg-amber-50 text-amber-700 ring-amber-200',
    dot: 'bg-amber-500',
  },
  ok: {
    label: 'En stock',
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    dot: 'bg-emerald-500',
  },
};

function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex justify-between gap-3 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-medium text-slate-900">{value}</span>
    </div>
  );
}

function LiveStockSection({
  stock,
  stockLoading,
  stockError,
}: {
  stock: InventoryLiveStock | null;
  stockLoading: boolean;
  stockError: string;
}) {
  return (
    <section className="space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        Disponibilidad por ciudad
      </h3>
      {stockLoading && (
        <div className="flex min-h-[140px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50">
          <Loader2 className="h-6 w-6 animate-spin text-brand" aria-hidden />
          <p className="text-sm text-slate-500">Consultando stock SAP…</p>
        </div>
      )}
      {!stockLoading && stockError && (
        <p className="rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          {stockError}
        </p>
      )}
      {!stockLoading && !stockError && stock && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Total SAP</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {stock.total != null
                ? `${formatNum(stock.total)} m`
                : stock.byCity.length
                  ? `${formatNum(
                      stock.byCity.reduce((s, c) => s + c.meters, 0)
                    )} m`
                  : '—'}
            </span>
          </div>
          {stock.byCity.length === 0 ? (
            <p className="text-sm text-slate-500">Sin stock en almacenes conocidos.</p>
          ) : (
            <ul className="space-y-2">
              {stock.byCity.map((city) => (
                <li
                  key={city.city}
                  className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-900">{city.city}</span>
                    <span className="tabular-nums font-semibold text-slate-900">
                      {formatNum(city.meters)} m
                    </span>
                  </div>
                  <ul className="mt-1 space-y-0.5">
                    {city.warehouses.map((wh) => (
                      <li
                        key={wh.code}
                        className="flex justify-between text-xs text-slate-500"
                      >
                        <span>
                          {wh.code} · {wh.name}
                        </span>
                        <span className="tabular-nums">
                          {formatNum(wh.meters)} m
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

export function InventoryDetailDrawer({
  detail,
  loading,
  stock,
  stockLoading,
  stockError,
  onClose,
}: {
  detail: InventoryDetail | null;
  loading: boolean;
  stock: InventoryLiveStock | null;
  stockLoading: boolean;
  stockError: string;
  onClose: () => void;
}) {
  if (!detail && !loading) return null;

  const ui = detail ? STATUS_UI[detail.status] : null;

  return (
    <aside className="flex w-full shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm max-h-[calc(100vh-6rem)] lg:w-[400px]">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div className="min-w-0">
          {loading && !detail ? (
            <p className="text-sm text-slate-500">Cargando detalle…</p>
          ) : detail ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-base font-semibold text-slate-900">
                  {detail.fabric}
                </h2>
                {ui && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${ui.className}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${ui.dot}`} />
                    {ui.label}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-slate-500">{detail.color}</p>
              <p className="text-xs tabular-nums text-slate-400">{detail.codigo}</p>
            </>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {detail && (
        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
          <div className="flex items-start gap-3">
            <AdminCatalogGroupThumbnail
              url={detail.imageUrl ?? undefined}
              alt={detail.fabric}
            />
            <div className="min-w-0 space-y-1 text-sm">
              <p className="font-medium text-slate-900">{detail.itemNameCompleto}</p>
              {(detail.clase || detail.categoria) && (
                <p className="text-slate-500">
                  {[detail.clase, detail.categoria].filter(Boolean).join(' · ')}
                </p>
              )}
              {detail.colorHex && (
                <p className="flex items-center gap-2 text-xs text-slate-500">
                  <span
                    className="h-3 w-3 rounded-full border border-slate-200"
                    style={{ backgroundColor: detail.colorHex }}
                  />
                  {detail.colorHex}
                </p>
              )}
            </div>
          </div>

          <LiveStockSection
            stock={stock}
            stockLoading={stockLoading}
            stockError={stockError}
          />

          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Comercial
            </h3>
            <Field label="Precio / metro" value={formatPesos(detail.precio)} />
            <Field label="Unidad" value={detail.unidadMedida ?? '—'} />
            <Field
              label="Disponible"
              value={`${formatNum(detail.stock)} m`}
            />
            <Field
              label="Venta semanal"
              value={`${formatNum(detail.weeklySalesMeters)} m`}
            />
            <Field label="Alcanza para" value={formatDays(detail.daysCover)} />
            <Field label="Activo" value={detail.activo ? 'Sí' : 'No'} />
            <Field label="Outlet" value={detail.outlet ? 'Sí' : 'No'} />
            {detail.caracteristica && (
              <Field label="Característica" value={detail.caracteristica} />
            )}
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Empaque SAP
            </h3>
            <Field label="Peso x metro" value={formatNum(detail.pesoXMetro, ' kg')} />
            <Field
              label="Metros x rollo"
              value={formatNum(detail.metrosXRollo, ' m')}
            />
            <Field label="Peso x rollo" value={formatNum(detail.pesoXRollo, ' kg')} />
            <Field
              label="Peso aproximado"
              value={formatNum(detail.pesoAproximadoKg, ' kg')}
            />
            <Field
              label="Dims (A×L×An)"
              value={
                detail.alto != null || detail.largo != null || detail.ancho != null
                  ? `${formatNum(detail.alto)} × ${formatNum(detail.largo)} × ${formatNum(detail.ancho)}`
                  : '—'
              }
            />
            <Field label="Alto volumen" value={detail.altoVolumen ? 'Sí' : 'No'} />
          </section>

          {(detail.descripcionCorta ||
            detail.descripcionLarga ||
            detail.caracteristicas ||
            detail.usos ||
            detail.cuidados) && (
            <section className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Contenido de línea
              </h3>
              {detail.descripcionCorta && (
                <div>
                  <p className="text-xs text-slate-400">Descripción corta</p>
                  <p className="text-sm text-slate-700">{detail.descripcionCorta}</p>
                </div>
              )}
              {detail.descripcionLarga && (
                <div>
                  <p className="text-xs text-slate-400">Descripción larga</p>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">
                    {detail.descripcionLarga}
                  </p>
                </div>
              )}
              {detail.caracteristicas && (
                <div>
                  <p className="text-xs text-slate-400">Características</p>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">
                    {detail.caracteristicas}
                  </p>
                </div>
              )}
              {detail.usos && (
                <div>
                  <p className="text-xs text-slate-400">Usos</p>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">
                    {detail.usos}
                  </p>
                </div>
              )}
              {detail.cuidados && (
                <div>
                  <p className="text-xs text-slate-400">Cuidados</p>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">
                    {detail.cuidados}
                  </p>
                </div>
              )}
            </section>
          )}

          <section className="space-y-2 border-t border-slate-100 pt-3">
            <Field label="Group key" value={detail.groupKey} />
            <Field
              label="Sync SAP"
              value={
                detail.syncedAt
                  ? new Intl.DateTimeFormat('es-CO', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    }).format(new Date(detail.syncedAt))
                  : '—'
              }
            />
          </section>
        </div>
      )}
    </aside>
  );
}
