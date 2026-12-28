import { apiFetch } from '@/lib/api';

export type CustomerAccountFilter = 'all' | 'account' | 'guest';
export type CustomerAdminFilter = 'all' | 'yes' | 'no';

export type AdminCustomerRow = {
  email: string;
  name: string;
  document: string | null;
  phone: string | null;
  city: string | null;
  orderCount: number;
  approvedTotalPesos: number;
  lastOrderAt: string;
  hasAccount: boolean;
  userId: string | null;
  userActive: boolean | null;
  isAdmin: boolean;
};

export type AdminCustomerOrder = {
  reference: string;
  createdAt: string;
  totalPesos: number;
  paymentStatus: string;
  uiStatus: string;
};

export type AdminCustomerDetail = AdminCustomerRow & {
  tipoDocumento: string | null;
  razonSocial: string | null;
  orders: AdminCustomerOrder[];
};

export type AdminCustomersListResponse = {
  rows: AdminCustomerRow[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
};

export async function fetchAdminCustomers(params: {
  q?: string;
  page?: number;
  limit?: number;
  account?: CustomerAccountFilter;
  admin?: CustomerAdminFilter;
}): Promise<AdminCustomersListResponse> {
  const qs = new URLSearchParams();
  if (params.q?.trim()) qs.set('q', params.q.trim());
  if (params.page != null) qs.set('page', String(params.page));
  if (params.limit != null) qs.set('limit', String(params.limit));
  if (params.account) qs.set('account', params.account);
  if (params.admin) qs.set('admin', params.admin);
  const q = qs.toString();
  return apiFetch<AdminCustomersListResponse>(
    `/api/admin/customers${q ? `?${q}` : ''}`
  );
}

export async function fetchAdminCustomerDetail(
  email: string
): Promise<AdminCustomerDetail> {
  return apiFetch<AdminCustomerDetail>(
    `/api/admin/customers/${encodeURIComponent(email)}`
  );
}

export async function promoteCustomer(
  email: string,
  password?: string
): Promise<{ message: string }> {
  return apiFetch(`/api/admin/customers/${encodeURIComponent(email)}/promote`, {
    method: 'POST',
    body: password ? { password } : {},
  });
}

export async function setCustomerPassword(
  email: string,
  password: string
): Promise<{ message: string; createdAccount: boolean }> {
  return apiFetch(`/api/admin/customers/${encodeURIComponent(email)}/password`, {
    method: 'POST',
    body: { password },
  });
}

export async function createAdminAccount(input: {
  email: string;
  nombre?: string;
  password: string;
}): Promise<{ message: string }> {
  return apiFetch('/api/admin/customers/admins', {
    method: 'POST',
    body: input,
  });
}
