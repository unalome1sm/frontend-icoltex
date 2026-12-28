'use client';

import { useCallback, useEffect, useState } from 'react';
import { SyncActionCard } from './sections/SyncActionCard';
import { SyncHeader } from './sections/SyncHeader';
import { SyncResultCard } from './sections/SyncResultCard';
import { SyncStatusCards } from './sections/SyncStatusCards';
import {
  fetchSyncStatus,
  runCatalogVitrinaSync,
  type CatalogVitrinaSyncResult,
  type SyncStatus,
} from './syncApi';

export function AdminSync() {
  const [status, setStatus] = useState<SyncStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [result, setResult] = useState<CatalogVitrinaSyncResult | null>(null);
  const [error, setError] = useState('');

  const loadStatus = useCallback(async () => {
    try {
      setStatus(await fetchSyncStatus());
    } catch {
      // Keep the previous status if a refresh fails.
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  async function handleSync() {
    setSyncing(true);
    setError('');
    setResult(null);
    try {
      const data = await runCatalogVitrinaSync();
      setResult(data);
      setStatus((prev) => ({
        ...prev,
        configured: prev?.configured ?? true,
        catalogVitrina: { groupCount: data.totalFetched, lastSyncedAt: data.syncedAt },
      }));
      await loadStatus();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al sincronizar');
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="@container space-y-5">
      <SyncHeader
        lastSyncedAt={status ? status.catalogVitrina.lastSyncedAt : undefined}
        loading={statusLoading}
      />
      <SyncStatusCards status={status} loading={statusLoading} />
      {error && (
        <p role="alert" className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <SyncActionCard
        syncing={syncing}
        unavailable={status?.configured === false}
        onSync={() => void handleSync()}
      />
      {result && <SyncResultCard result={result} />}
    </div>
  );
}
