'use client';

import { useCallback, useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

type SyncStatusResponse = {
  catalogVitrina?: {
    groupCount?: number;
    lastSyncedAt?: string | null;
  };
};

type SapChipState = {
  label: string;
  tone: 'ok' | 'warn' | 'muted';
};

function formatSapRelativeLabel(lastSyncedAt: string | null | undefined): SapChipState {
  if (!lastSyncedAt) {
    return { label: 'SAP sin sincronizar', tone: 'warn' };
  }

  const syncedMs = new Date(lastSyncedAt).getTime();
  if (Number.isNaN(syncedMs)) {
    return { label: 'SAP estado desconocido', tone: 'warn' };
  }

  const diffMs = Date.now() - syncedMs;
  if (diffMs < 0) {
    return { label: 'SAP actualizado ahora', tone: 'ok' };
  }

  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) {
    return { label: 'SAP actualizado ahora', tone: 'ok' };
  }
  if (minutes < 60) {
    return { label: `SAP actualizado hace ${minutes} min`, tone: 'ok' };
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return {
      label: `SAP actualizado hace ${hours} h`,
      tone: hours >= 6 ? 'warn' : 'ok',
    };
  }

  const days = Math.floor(hours / 24);
  return {
    label: `SAP actualizado hace ${days} d`,
    tone: 'warn',
  };
}

const DOT_CLASS: Record<SapChipState['tone'], string> = {
  ok: 'bg-emerald-500',
  warn: 'bg-amber-500',
  muted: 'bg-slate-300',
};

export function SapSyncChip({
  lastSyncedAt,
}: {
  /** When provided, skips the status fetch and just formats this value. */
  lastSyncedAt?: string | null;
} = {}) {
  const [sapChip, setSapChip] = useState<SapChipState>({
    label: 'Consultando SAP…',
    tone: 'muted',
  });

  const refreshSapStatus = useCallback(async () => {
    if (lastSyncedAt !== undefined) {
      setSapChip(formatSapRelativeLabel(lastSyncedAt));
      return;
    }
    try {
      const data = await apiFetch<SyncStatusResponse>('/api/sync/status');
      setSapChip(formatSapRelativeLabel(data.catalogVitrina?.lastSyncedAt));
    } catch {
      setSapChip({ label: 'SAP estado desconocido', tone: 'warn' });
    }
  }, [lastSyncedAt]);

  useEffect(() => {
    void refreshSapStatus();
    if (lastSyncedAt !== undefined) return;
    const id = window.setInterval(() => {
      void refreshSapStatus();
    }, 60_000);
    return () => window.clearInterval(id);
  }, [refreshSapStatus, lastSyncedAt]);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">
      <span
        className={`h-2 w-2 rounded-full ${DOT_CLASS[sapChip.tone]}`}
        aria-hidden
      />
      {sapChip.label}
    </div>
  );
}
