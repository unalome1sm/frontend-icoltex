'use client';

import { useCallback, useEffect, useState } from 'react';
import { OrderDetailDrawer } from './detail/OrderDetailDrawer';
import {
  cancelOrderDispatch,
  downloadOrdersExport,
  fetchAdminOrderDetail,
  fetchAdminOrders,
  patchOrderFulfillment,
  type AdminOrderDetail,
  type AdminOrdersListResponse,
  type FulfillmentStatus,
  type SalesPeriod,
  type SalesTab,
} from './salesApi';
import { SalesHeader } from './sections/SalesHeader';
import { SalesTable } from './sections/SalesTable';
import { SalesToolbar } from './sections/SalesToolbar';

const EMPTY_COUNTS: Record<SalesTab, number> = {
  all: 0,
  pending_payment: 0,
  to_prepare: 0,
  ready_to_ship: 0,
  shipped: 0,
  delivered: 0,
  canceled: 0,
};

export function AdminSales({
  initialPeriod = '30d',
  initialTab = 'all',
  initialOrder,
}: {
  initialPeriod?: SalesPeriod;
  initialTab?: SalesTab;
  initialOrder?: string;
}) {
  const [period, setPeriod] = useState<SalesPeriod>(initialPeriod);
  const [tab, setTab] = useState<SalesTab>(initialTab);
  const [q, setQ] = useState('');
  const [qDebounced, setQDebounced] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<AdminOrdersListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);

  const [selectedRef, setSelectedRef] = useState<string | null>(initialOrder ?? null);
  const [detail, setDetail] = useState<AdminOrderDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [advancing, setAdvancing] = useState(false);
  const [canceling, setCanceling] = useState(false);
  const [cancelError, setCancelError] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => setQDebounced(q), 300);
    return () => window.clearTimeout(id);
  }, [q]);

  const loadList = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchAdminOrders({
        period,
        tab,
        q: qDebounced,
        ciudad: ciudad || undefined,
        page,
        limit: 10,
      });
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar ventas');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [period, tab, qDebounced, ciudad, page]);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  useEffect(() => {
    if (!selectedRef) {
      setDetail(null);
      return;
    }
    let cancelled = false;
    setDetailLoading(true);
    setCancelError('');
    void fetchAdminOrderDetail(selectedRef)
      .then((d) => {
        if (!cancelled) setDetail(d);
      })
      .catch(() => {
        if (!cancelled) setDetail(null);
      })
      .finally(() => {
        if (!cancelled) setDetailLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedRef]);

  function handleTabChange(next: SalesTab) {
    setTab(next);
    setPage(1);
  }

  function handlePeriodChange(next: SalesPeriod) {
    setPeriod(next);
    setPage(1);
  }

  function handleQChange(next: string) {
    setQ(next);
    setPage(1);
  }

  function handleCiudadChange(next: string) {
    setCiudad(next);
    setPage(1);
  }

  async function handleExport() {
    setExporting(true);
    try {
      await downloadOrdersExport({
        period,
        tab,
        q: qDebounced,
        ciudad: ciudad || undefined,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al exportar');
    } finally {
      setExporting(false);
    }
  }

  async function handleAdvance(status: FulfillmentStatus) {
    if (!selectedRef) return;
    setAdvancing(true);
    setError('');
    setCancelError('');
    try {
      const updated = await patchOrderFulfillment(selectedRef, status);
      setDetail(updated);
      await loadList();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar estado');
      // A failed dispatch may have left the order waiting for reconciliation.
      const refreshed = await fetchAdminOrderDetail(selectedRef).catch(() => null);
      if (refreshed) {
        setDetail((current) => (current?.reference === refreshed.reference ? refreshed : current));
      }
    } finally {
      setAdvancing(false);
    }
  }

  function handleReconciled(updated: AdminOrderDetail) {
    setDetail((current) => (current?.reference === updated.reference ? updated : current));
    void loadList();
  }

  async function handleCancelDispatch() {
    if (!selectedRef) return;
    setCanceling(true);
    setCancelError('');
    try {
      const updated = await cancelOrderDispatch(selectedRef);
      setDetail(updated);
      await loadList();
    } catch (err) {
      setCancelError(err instanceof Error ? err.message : 'No se pudo anular la guía');
    } finally {
      setCanceling(false);
    }
  }

  const counts = data?.counts ?? EMPTY_COUNTS;

  return (
    <div className="space-y-5">
      <SalesHeader
        totalInPeriod={counts.all}
        period={period}
        onPeriodChange={handlePeriodChange}
        onExport={() => void handleExport()}
        exporting={exporting}
      />
      <SalesToolbar
        tab={tab}
        onTabChange={handleTabChange}
        counts={counts}
        q={q}
        onQChange={handleQChange}
        ciudad={ciudad}
        onCiudadChange={handleCiudadChange}
        cities={data?.cities ?? []}
      />
      {error && (
        <p className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        <div className="min-w-0 flex-1">
          <SalesTable
            rows={data?.rows ?? []}
            loading={loading}
            selectedReference={selectedRef}
            onSelect={setSelectedRef}
            page={data?.pagination.page ?? page}
            totalPages={data?.pagination.totalPages ?? 1}
            total={data?.pagination.total ?? 0}
            limit={data?.pagination.limit ?? 10}
            onPageChange={setPage}
          />
        </div>
        {(selectedRef || detailLoading) && (
          <OrderDetailDrawer
            detail={detail}
            loading={detailLoading}
            advancing={advancing}
            canceling={canceling}
            cancelError={cancelError}
            onClose={() => {
              setSelectedRef(null);
              setCancelError('');
            }}
            onAdvance={(s) => void handleAdvance(s)}
            onCancelDispatch={() => void handleCancelDispatch()}
            onReconciled={handleReconciled}
          />
        )}
      </div>
    </div>
  );
}
