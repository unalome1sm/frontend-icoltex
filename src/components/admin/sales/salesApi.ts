import { apiFetch, getApiUrl, getAuthHeaders } from '@/lib/api';

export type SalesPeriod = '7d' | '30d' | '90d';

export type SalesTab =
  | 'all'
  | 'pending_payment'
  | 'to_prepare'
  | 'ready_to_ship'
  | 'shipped'
  | 'delivered'
  | 'canceled';

export type SalesUiStatus = SalesTab extends 'all' ? never : SalesTab;

export type FulfillmentStatus =
  | 'to_prepare'
  | 'ready_to_ship'
  | 'shipped'
  | 'delivered';

export type AdminOrderListRow = {
  reference: string;
  createdAt: string;
  customerName: string;
  city: string;
  totalMeters: number;
  totalPesos: number;
  uiStatus: Exclude<SalesTab, 'all'>;
  paymentStatus: string;
  fulfillmentStatus: FulfillmentStatus | null;
};

export type AdminOrderDetail = {
  reference: string;
  createdAt: string;
  updatedAt: string;
  paidAt?: string;
  paymentStatus: string;
  fulfillmentStatus: FulfillmentStatus | null;
  uiStatus: Exclude<SalesTab, 'all'>;
  statusMessage?: string;
  paymentMethodType?: string;
  wompiTransactionId?: string;
  customer: {
    nombre: string;
    apellidos?: string;
    email: string;
    telefono: string;
    movil?: string;
    razonSocial?: string;
  };
  shipping: {
    departamento: string;
    ciudad: string;
    direccion: string;
    tipoVivienda: string;
    apartamento?: string;
    notas?: string;
  };
  items: Array<{
    productId: string;
    nombre: string;
    color?: string;
    quantity: number;
    measure: string;
    unitPrice: number;
    lineTotal: number;
    imageUrl?: string;
    meters: number;
  }>;
  subtotalPesos: number;
  discountPesos?: number;
  welcomeDiscountReview?: { reason: string; conflictReference?: string };
  ivaPesos: number;
  shippingCostPesos: number;
  totalPesos: number;
  totalMeters: number;
  nextFulfillmentStatus: FulfillmentStatus | null;
  nextFulfillmentLabel: string | null;
  tccRemesa?: string;
  tccDispatchStatus?: string;
  tccDispatchError?: string;
  tccDispatchAttemptAt?: string;
  tccUnconfirmedRemesa?: string;
  tccLastReconciliation?: {
    action: 'link' | 'authorize_new';
    remesa?: string;
    adminEmail: string;
    at: string;
  };
  originWarehouse?: string;
  originWarehouseName?: string;
  tccLastStatusCode?: string;
  tccLastStatusLabel?: string;
  tccNovedad?: { codigo?: string; descripcion?: string; fecha?: string };
  sapDocNum?: string;
  invoiceEmailError?: string;
  invoiceEmailStatus?: 'sending' | 'sent' | 'failed' | 'uncertain';
};

export type AdminOrdersListResponse = {
  rows: AdminOrderListRow[];
  counts: Record<SalesTab, number>;
  cities: string[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
};

export type SalesListParams = {
  period?: SalesPeriod;
  tab?: SalesTab;
  q?: string;
  ciudad?: string;
  page?: number;
  limit?: number;
};

function buildQuery(params: SalesListParams): string {
  const qs = new URLSearchParams();
  if (params.period) qs.set('period', params.period);
  if (params.tab) qs.set('tab', params.tab);
  if (params.q?.trim()) qs.set('q', params.q.trim());
  if (params.ciudad?.trim()) qs.set('ciudad', params.ciudad.trim());
  if (params.page != null) qs.set('page', String(params.page));
  if (params.limit != null) qs.set('limit', String(params.limit));
  const q = qs.toString();
  return q ? `?${q}` : '';
}

export async function fetchAdminOrders(
  params: SalesListParams
): Promise<AdminOrdersListResponse> {
  return apiFetch<AdminOrdersListResponse>(`/api/admin/orders${buildQuery(params)}`);
}

export async function fetchAdminOrderDetail(
  reference: string
): Promise<AdminOrderDetail> {
  return apiFetch<AdminOrderDetail>(
    `/api/admin/orders/${encodeURIComponent(reference)}`
  );
}

export async function patchOrderFulfillment(
  reference: string,
  status: FulfillmentStatus
): Promise<AdminOrderDetail> {
  return apiFetch<AdminOrderDetail>(
    `/api/admin/orders/${encodeURIComponent(reference)}/fulfillment`,
    { method: 'PATCH', body: { status } }
  );
}

export async function cancelOrderDispatch(
  reference: string
): Promise<AdminOrderDetail> {
  return apiFetch<AdminOrderDetail>(
    `/api/admin/orders/${encodeURIComponent(reference)}/anular-guia`,
    { method: 'POST' }
  );
}

export async function linkDispatchGuide(
  reference: string,
  guide: string
): Promise<AdminOrderDetail> {
  return apiFetch<AdminOrderDetail>(
    `/api/admin/orders/${encodeURIComponent(reference)}/conciliar-guia`,
    { method: 'POST', body: { remesa: guide } }
  );
}

export async function authorizeNewDispatchGuide(
  reference: string
): Promise<AdminOrderDetail> {
  return apiFetch<AdminOrderDetail>(
    `/api/admin/orders/${encodeURIComponent(reference)}/autorizar-guia`,
    { method: 'POST', body: { confirmedNotCreated: true } }
  );
}

export async function downloadOrderReceipt(reference: string): Promise<void> {
  const url = getApiUrl(
    `/api/admin/orders/${encodeURIComponent(reference)}/comprobante`
  );
  const res = await fetch(url, {
    credentials: 'include',
    headers: getAuthHeaders(),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(
      (data as { error?: string }).error ||
        `Error ${res.status} al obtener el comprobante`
    );
  }
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  window.open(objectUrl, '_blank', 'noopener,noreferrer');
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
}

export async function resendOrderReceipt(
  reference: string
): Promise<{ ok: true; invoiceEmailSentAt: string; invoiceEmailError: null }> {
  return apiFetch<{
    ok: true;
    invoiceEmailSentAt: string;
    invoiceEmailError: null;
  }>(`/api/admin/orders/${encodeURIComponent(reference)}/comprobante/reenviar`, {
    method: 'POST',
  });
}

export async function downloadOrderLabel(reference: string): Promise<void> {
  const url = getApiUrl(`/api/admin/orders/${encodeURIComponent(reference)}/rotulo`);
  const res = await fetch(url, {
    credentials: 'include',
    headers: getAuthHeaders(),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(
      (data as { error?: string }).error || `Error ${res.status} al obtener el rótulo`
    );
  }
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  window.open(objectUrl, '_blank', 'noopener,noreferrer');
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
}

export async function downloadOrdersExport(params: SalesListParams): Promise<void> {
  const url = getApiUrl(`/api/admin/orders/export${buildQuery(params)}`);
  const res = await fetch(url, {
    credentials: 'include',
    headers: getAuthHeaders(),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(
      (data as { error?: string }).error || `Error ${res.status} al exportar`
    );
  }
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = 'ventas-icoltex.csv';
  a.click();
  URL.revokeObjectURL(objectUrl);
}

export const UI_STATUS_LABEL: Record<Exclude<SalesTab, 'all'>, string> = {
  pending_payment: 'Pago pendiente',
  to_prepare: 'Por preparar',
  ready_to_ship: 'Por enviar',
  shipped: 'En camino',
  delivered: 'Entregado',
  canceled: 'Cancelado',
};

export const UI_STATUS_CLASS: Record<Exclude<SalesTab, 'all'>, string> = {
  pending_payment: 'bg-amber-50 text-amber-700 ring-amber-200',
  to_prepare: 'bg-sky-50 text-sky-700 ring-sky-200',
  ready_to_ship: 'bg-blue-50 text-blue-700 ring-blue-200',
  shipped: 'bg-slate-100 text-slate-700 ring-slate-200',
  delivered: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  canceled: 'bg-slate-800 text-white ring-slate-800',
};
