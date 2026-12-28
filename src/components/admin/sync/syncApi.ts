import { apiFetch } from '@/lib/api';

export type SyncStatus = {
  configured: boolean;
  catalogVitrina: {
    groupCount: number;
    lastSyncedAt: string | null;
  };
  message?: string;
};

export type CatalogVitrinaSyncResult = {
  message?: string;
  totalFetched: number;
  upserted: number;
  removed: number;
  variantCount: number;
  groupsWithImages: number;
  productsUpdatedWithDims: number;
  syncedAt: string;
};

export async function fetchSyncStatus(): Promise<SyncStatus> {
  return apiFetch<SyncStatus>('/api/sync/status');
}

export async function runCatalogVitrinaSync(): Promise<CatalogVitrinaSyncResult> {
  return apiFetch<CatalogVitrinaSyncResult>('/api/sync/catalog-vitrina', {
    method: 'POST',
  });
}

export function formatSyncCount(value: number): string {
  return new Intl.NumberFormat('es-CO').format(value);
}

export function formatSyncDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Fecha desconocida';
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
