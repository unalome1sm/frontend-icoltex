'use client';

import { useCallback, useEffect, useState } from 'react';
import { CustomerDetailDrawer } from './detail/CustomerDetailDrawer';
import {
  createAdminAccount,
  fetchAdminCustomerDetail,
  fetchAdminCustomers,
  promoteCustomer,
  setCustomerPassword,
  type AdminCustomerDetail,
  type AdminCustomersListResponse,
  type CustomerAccountFilter,
  type CustomerAdminFilter,
} from './customersApi';
import { CustomersHeader } from './sections/CustomersHeader';
import { CustomersTable } from './sections/CustomersTable';
import { CustomersToolbar } from './sections/CustomersToolbar';

export function AdminCustomers() {
  const [q, setQ] = useState('');
  const [qDebounced, setQDebounced] = useState('');
  const [account, setAccount] = useState<CustomerAccountFilter>('all');
  const [admin, setAdmin] = useState<CustomerAdminFilter>('all');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<AdminCustomersListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [detail, setDetail] = useState<AdminCustomerDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const [showCreateAdmin, setShowCreateAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminNombre, setAdminNombre] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminConfirm, setAdminConfirm] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => setQDebounced(q), 300);
    return () => window.clearTimeout(id);
  }, [q]);

  const loadList = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchAdminCustomers({
        q: qDebounced,
        account,
        admin,
        page,
        limit: 50,
      });
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar clientes');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [qDebounced, account, admin, page]);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  useEffect(() => {
    if (!selectedEmail) {
      setDetail(null);
      return;
    }
    let cancelled = false;
    setDetailLoading(true);
    void fetchAdminCustomerDetail(selectedEmail)
      .then((d) => {
        if (!cancelled) setDetail(d);
      })
      .catch((err) => {
        if (!cancelled) {
          setDetail(null);
          setError(err instanceof Error ? err.message : 'Error al cargar cliente');
        }
      })
      .finally(() => {
        if (!cancelled) setDetailLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedEmail]);

  async function refreshSelected() {
    if (!selectedEmail) return;
    const d = await fetchAdminCustomerDetail(selectedEmail);
    setDetail(d);
    await loadList();
  }

  async function handleSetPassword(password: string) {
    if (!selectedEmail) return;
    setBusy(true);
    setError('');
    try {
      await setCustomerPassword(selectedEmail, password);
      await refreshSelected();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al asignar contraseña');
    } finally {
      setBusy(false);
    }
  }

  async function handlePromote(password?: string) {
    if (!selectedEmail) return;
    setBusy(true);
    setError('');
    try {
      await promoteCustomer(selectedEmail, password);
      await refreshSelected();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al promover');
    } finally {
      setBusy(false);
    }
  }

  async function handleCreateAdmin() {
    setError('');
    if (adminPassword.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (adminPassword !== adminConfirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setBusy(true);
    try {
      await createAdminAccount({
        email: adminEmail,
        nombre: adminNombre,
        password: adminPassword,
      });
      setShowCreateAdmin(false);
      setAdminEmail('');
      setAdminNombre('');
      setAdminPassword('');
      setAdminConfirm('');
      await loadList();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear administrador');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <CustomersHeader
        total={data?.pagination.total ?? 0}
        onCreateAdmin={() => setShowCreateAdmin(true)}
      />
      <CustomersToolbar
        q={q}
        onQChange={(v) => {
          setQ(v);
          setPage(1);
        }}
        account={account}
        onAccountChange={(v) => {
          setAccount(v);
          setPage(1);
        }}
        admin={admin}
        onAdminChange={(v) => {
          setAdmin(v);
          setPage(1);
        }}
      />
      {error && (
        <p className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        <div className="min-w-0 flex-1">
          <CustomersTable
            rows={data?.rows ?? []}
            loading={loading}
            selectedEmail={selectedEmail}
            onSelect={setSelectedEmail}
            page={data?.pagination.page ?? page}
            totalPages={data?.pagination.totalPages ?? 1}
            total={data?.pagination.total ?? 0}
            limit={data?.pagination.limit ?? 50}
            onPageChange={setPage}
          />
        </div>
        {(selectedEmail || detailLoading) && (
          <CustomerDetailDrawer
            detail={detail}
            loading={detailLoading}
            busy={busy}
            onClose={() => setSelectedEmail(null)}
            onSetPassword={handleSetPassword}
            onPromote={handlePromote}
          />
        )}
      </div>

      {showCreateAdmin && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <h2 className="text-base font-semibold text-slate-900">Crear administrador</h2>
            <p className="mt-1 text-sm text-slate-500">
              Podrá entrar al panel con este correo y contraseña.
            </p>
            <div className="mt-4 space-y-2">
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
              />
              <input
                type="text"
                value={adminNombre}
                onChange={(e) => setAdminNombre(e.target.value)}
                placeholder="Nombre"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
              />
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Contraseña"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
              />
              <input
                type="password"
                value={adminConfirm}
                onChange={(e) => setAdminConfirm(e.target.value)}
                placeholder="Confirmar contraseña"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateAdmin(false)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleCreateAdmin()}
                className="rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                Crear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
