'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchCatalogFilterMeta } from '@/lib/catalog';
import { InventoryDetailDrawer } from './detail/InventoryDetailDrawer';
import {
  DEFAULT_INVENTORY_THRESHOLD,
  fetchInventory,
  fetchInventoryDetail,
  fetchInventoryLiveStock,
  readInventoryThreshold,
  writeInventoryThreshold,
  type InventoryDetail,
  type InventoryListResponse,
  type InventoryLiveStock,
  type InventorySort,
  type InventoryStatusFilter,
} from './inventoryApi';
import { InventoryHeader } from './sections/InventoryHeader';
import { InventoryTable } from './sections/InventoryTable';
import { InventoryToolbar } from './sections/InventoryToolbar';

const EMPTY_COUNTS = { replenish: 0, out: 0, low: 0, inStock: 0, all: 0 };

export function AdminInventory() {
  const [status, setStatus] = useState<InventoryStatusFilter>('replenish');
  const [q, setQ] = useState('');
  const [qDebounced, setQDebounced] = useState('');
  const [clase, setClase] = useState('');
  const [sort, setSort] = useState<InventorySort>('days_asc');
  const [threshold, setThreshold] = useState(DEFAULT_INVENTORY_THRESHOLD);
  const [page, setPage] = useState(1);
  const [clases, setClases] = useState<string[]>([]);
  const [data, setData] = useState<InventoryListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedCodigo, setSelectedCodigo] = useState<string | null>(null);
  const [detail, setDetail] = useState<InventoryDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [stockData, setStockData] = useState<InventoryLiveStock | null>(null);
  const [stockLoading, setStockLoading] = useState(false);
  const [stockError, setStockError] = useState('');

  useEffect(() => {
    setThreshold(readInventoryThreshold());
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => setQDebounced(q), 300);
    return () => window.clearTimeout(id);
  }, [q]);

  useEffect(() => {
    void fetchCatalogFilterMeta()
      .then((meta) => setClases(meta.clases ?? []))
      .catch(() => setClases([]));
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchInventory({
        status,
        q: qDebounced,
        clase: clase || undefined,
        sort,
        threshold,
        page,
        limit: 50,
      });
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar inventario');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [status, qDebounced, clase, sort, threshold, page]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!selectedCodigo) {
      setDetail(null);
      setStockData(null);
      setStockError('');
      setStockLoading(false);
      return;
    }
    let cancelled = false;
    setDetailLoading(true);
    setStockLoading(true);
    setStockData(null);
    setStockError('');

    void fetchInventoryDetail(selectedCodigo, threshold)
      .then((d) => {
        if (!cancelled) setDetail(d);
      })
      .catch((err) => {
        if (!cancelled) {
          setDetail(null);
          setError(
            err instanceof Error ? err.message : 'Error al cargar detalle'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setDetailLoading(false);
      });

    void fetchInventoryLiveStock(selectedCodigo)
      .then((s) => {
        if (!cancelled) setStockData(s);
      })
      .catch((err) => {
        if (!cancelled) {
          setStockData(null);
          setStockError(
            err instanceof Error ? err.message : 'Error al consultar stock SAP'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setStockLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCodigo, threshold]);

  function handleStatusChange(next: InventoryStatusFilter) {
    setStatus(next);
    setPage(1);
  }

  function handleQChange(next: string) {
    setQ(next);
    setPage(1);
  }

  function handleClaseChange(next: string) {
    setClase(next);
    setPage(1);
  }

  function handleSortChange(next: InventorySort) {
    setSort(next);
    setPage(1);
  }

  function handleChangeThreshold() {
    const raw = window.prompt(
      'Avisar con menos de cuántos metros?',
      String(threshold)
    );
    if (raw == null) return;
    const n = Number(raw.replace(',', '.'));
    if (!Number.isFinite(n) || n < 0) {
      window.alert('Ingresa un número válido (≥ 0).');
      return;
    }
    writeInventoryThreshold(n);
    setThreshold(n);
    setPage(1);
  }

  const counts = data?.counts ?? EMPTY_COUNTS;

  return (
    <div className="space-y-5">
      <InventoryHeader lastSyncedAt={data?.lastSyncedAt} />
      <InventoryToolbar
        status={status}
        onStatusChange={handleStatusChange}
        counts={counts}
        q={q}
        onQChange={handleQChange}
        clase={clase}
        onClaseChange={handleClaseChange}
        clases={clases}
        sort={sort}
        onSortChange={handleSortChange}
        threshold={threshold}
        onChangeThreshold={handleChangeThreshold}
      />
      {error && (
        <p className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        <div className="min-w-0 flex-1">
          <InventoryTable
            rows={data?.rows ?? []}
            loading={loading}
            replenishCount={counts.replenish}
            page={data?.pagination.page ?? page}
            totalPages={data?.pagination.totalPages ?? 1}
            onPageChange={setPage}
            selectedCodigo={selectedCodigo}
            onSelect={setSelectedCodigo}
          />
        </div>
        {(selectedCodigo || detailLoading) && (
          <InventoryDetailDrawer
            detail={detail}
            loading={detailLoading}
            stock={stockData}
            stockLoading={stockLoading}
            stockError={stockError}
            onClose={() => setSelectedCodigo(null)}
          />
        )}
      </div>
    </div>
  );
}
