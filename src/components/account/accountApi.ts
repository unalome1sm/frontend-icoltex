import { apiFetch, getApiUrl, getAuthHeaders } from '@/lib/api';

export type AccountUiStatus =
  | 'pending_payment'
  | 'to_prepare'
  | 'ready_to_ship'
  | 'shipped'
  | 'delivered'
  | 'canceled';

export type AccountOrderItem = {
  productId: string;
  nombre: string;
  quantity: number;
  measure: 'metro' | 'rollo' | 'peso';
  color?: string;
  unitPrice: number;
  lineTotal: number;
  imageUrl?: string;
};

export type AccountOrderSummary = {
  reference: string;
  createdAt: string;
  uiStatus: AccountUiStatus;
  totalPesos: number;
  items: AccountOrderItem[];
};

export type AccountOrderDetail = AccountOrderSummary & {
  paymentStatus: string;
  sapDocNum?: string;
  subtotalPesos: number;
  discountPesos?: number;
  ivaPesos: number;
  shippingCostPesos: number;
  tccRemesa?: string;
  tccLastStatusLabel?: string;
  shipping: {
    departamento: string;
    ciudad: string;
    direccion: string;
    tipoVivienda: string;
    apartamento?: string;
    notas?: string;
  };
};

export const ACCOUNT_STATUS_LABEL: Record<AccountUiStatus, string> = {
  pending_payment: 'Pago pendiente',
  to_prepare: 'Preparando',
  ready_to_ship: 'Preparando',
  shipped: 'En camino',
  delivered: 'Entregado',
  canceled: 'Cancelado',
};

export const ACCOUNT_STATUS_CLASS: Record<AccountUiStatus, string> = {
  pending_payment: 'bg-amber-50 text-amber-700',
  to_prepare: 'bg-sky-50 text-sky-700',
  ready_to_ship: 'bg-sky-50 text-sky-700',
  shipped: 'bg-slate-100 text-slate-700',
  delivered: 'bg-emerald-50 text-emerald-700',
  canceled: 'bg-slate-800 text-white',
};

export const MEASURE_LABEL: Record<AccountOrderItem['measure'], string> = {
  metro: 'm',
  rollo: 'rollo',
  peso: 'kg',
};

const ACTIVE_STATUSES: AccountUiStatus[] = [
  'pending_payment',
  'to_prepare',
  'ready_to_ship',
  'shipped',
];

export function isActiveOrder(status: AccountUiStatus) {
  return ACTIVE_STATUSES.includes(status);
}

export function formatAccountPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatAccountDate(iso: string) {
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso));
}

export function itemSummary(item: AccountOrderItem) {
  const measure = `${item.quantity} ${MEASURE_LABEL[item.measure]}`;
  return [measure, item.color].filter(Boolean).join(', ');
}

export async function fetchAccountOrders() {
  return apiFetch<{ orders: AccountOrderSummary[] }>('/api/account/orders');
}

export async function fetchAccountOrder(reference: string) {
  return apiFetch<{ order: AccountOrderDetail }>(
    `/api/account/orders/${encodeURIComponent(reference)}`
  );
}

async function openPdfBlob(
  path: string,
  fallbackError: string,
  extraHeaders?: Record<string, string>
): Promise<void> {
  const url = getApiUrl(path);
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      ...(getAuthHeaders() as Record<string, string>),
      ...extraHeaders,
    },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(
      (data as { error?: string }).error || `Error ${res.status} ${fallbackError}`
    );
  }
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  window.open(objectUrl, '_blank', 'noopener,noreferrer');
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
}

export async function downloadAccountOrderReceipt(reference: string): Promise<void> {
  await openPdfBlob(
    `/api/account/orders/${encodeURIComponent(reference)}/comprobante`,
    'al obtener el comprobante'
  );
}

export async function downloadOrderReceiptByReference(
  reference: string,
  lookupToken?: string
): Promise<void> {
  await openPdfBlob(
    `/api/orders/${encodeURIComponent(reference)}/comprobante`,
    'al obtener el comprobante',
    lookupToken ? { 'x-order-lookup-token': lookupToken } : undefined
  );
}
