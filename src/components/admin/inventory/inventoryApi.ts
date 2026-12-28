import { apiFetch } from '@/lib/api';

export type InventoryRowStatus = 'out' | 'low' | 'ok';

export type InventoryStatusFilter =
  | 'replenish'
  | 'out'
  | 'low'
  | 'in_stock'
  | 'all';

export type InventorySort =
  | 'days_asc'
  | 'stock_asc'
  | 'stock_desc'
  | 'name_asc';

export type InventoryRow = {
  id: string;
  fabric: string;
  color: string;
  imageUrl: string | null;
  codigo: string;
  clase: string | null;
  precio: number | null;
  stock: number;
  weeklySalesMeters: number;
  daysCover: number | null;
  status: InventoryRowStatus;
};

export type InventoryListResponse = {
  rows: InventoryRow[];
  counts: {
    replenish: number;
    out: number;
    low: number;
    inStock: number;
    all: number;
  };
  lastSyncedAt: string | null;
  threshold: number;
  pagination: { page: number; limit: number; total: number; totalPages: number };
};

export type InventoryListParams = {
  status?: InventoryStatusFilter;
  q?: string;
  clase?: string;
  sort?: InventorySort;
  threshold?: number;
  page?: number;
  limit?: number;
};

export const INVENTORY_THRESHOLD_KEY = 'icoltex_inventory_low_threshold';
export const DEFAULT_INVENTORY_THRESHOLD = 30;

export function readInventoryThreshold(): number {
  if (typeof window === 'undefined') return DEFAULT_INVENTORY_THRESHOLD;
  const raw = localStorage.getItem(INVENTORY_THRESHOLD_KEY);
  const n = raw != null ? Number(raw) : NaN;
  if (!Number.isFinite(n) || n < 0) return DEFAULT_INVENTORY_THRESHOLD;
  return n;
}

export function writeInventoryThreshold(value: number) {
  localStorage.setItem(INVENTORY_THRESHOLD_KEY, String(value));
}

export type InventoryDetail = {
  codigo: string;
  fabric: string;
  color: string;
  colorHex: string | null;
  imageUrl: string | null;
  itemNameCompleto: string;
  clase: string | null;
  categoria: string | null;
  groupKey: string;
  stock: number;
  status: InventoryRowStatus;
  activo: boolean;
  outlet: boolean;
  precio: number | null;
  unidadMedida: string | null;
  caracteristica: string | null;
  pesoAproximadoKg: number | null;
  alto: number | null;
  largo: number | null;
  ancho: number | null;
  pesoXMetro: number | null;
  metrosXRollo: number | null;
  pesoXRollo: number | null;
  altoVolumen: boolean;
  descripcionCorta: string | null;
  descripcionLarga: string | null;
  caracteristicas: string | null;
  usos: string | null;
  cuidados: string | null;
  groupImageUrls: string[];
  weeklySalesMeters: number;
  daysCover: number | null;
  syncedAt: string | null;
  threshold: number;
};

export async function fetchInventory(
  params: InventoryListParams
): Promise<InventoryListResponse> {
  const qs = new URLSearchParams();
  if (params.status) qs.set('status', params.status);
  if (params.q?.trim()) qs.set('q', params.q.trim());
  if (params.clase?.trim()) qs.set('clase', params.clase.trim());
  if (params.sort) qs.set('sort', params.sort);
  if (params.threshold != null) qs.set('threshold', String(params.threshold));
  if (params.page != null) qs.set('page', String(params.page));
  if (params.limit != null) qs.set('limit', String(params.limit));
  const q = qs.toString();
  return apiFetch<InventoryListResponse>(
    `/api/admin/inventory${q ? `?${q}` : ''}`
  );
}

export async function fetchInventoryDetail(
  codigo: string,
  threshold?: number
): Promise<InventoryDetail> {
  const qs = new URLSearchParams();
  if (threshold != null) qs.set('threshold', String(threshold));
  const q = qs.toString();
  return apiFetch<InventoryDetail>(
    `/api/admin/inventory/${encodeURIComponent(codigo)}${q ? `?${q}` : ''}`
  );
}

export type InventoryLiveStock = {
  itemCode: string;
  total: number | null;
  byCity: Array<{
    city: string;
    meters: number;
    warehouses: Array<{ code: string; name: string; meters: number }>;
  }>;
};

export async function fetchInventoryLiveStock(
  codigo: string
): Promise<InventoryLiveStock> {
  return apiFetch<InventoryLiveStock>(
    `/api/admin/inventory/${encodeURIComponent(codigo)}/stock`
  );
}
