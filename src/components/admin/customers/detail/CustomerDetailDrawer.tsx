'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { CustomerPrivacyPanel } from '@/components/privacy';
import type { AdminCustomerDetail } from '../customersApi';

function formatPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

export function CustomerDetailDrawer({
  detail,
  loading,
  busy,
  onClose,
  onSetPassword,
  onPromote,
}: {
  detail: AdminCustomerDetail | null;
  loading: boolean;
  busy: boolean;
  onClose: () => void;
  onSetPassword: (password: string) => Promise<void>;
  onPromote: (password?: string) => Promise<void>;
}) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [promotePassword, setPromotePassword] = useState('');
  const [localError, setLocalError] = useState('');

  if (!detail && !loading) return null;

  async function handlePassword() {
    setLocalError('');
    if (password.length < 8) {
      setLocalError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (password !== confirm) {
      setLocalError('Las contraseñas no coinciden.');
      return;
    }
    await onSetPassword(password);
    setPassword('');
    setConfirm('');
  }

  async function handlePromote() {
    setLocalError('');
    await onPromote(promotePassword.trim() || undefined);
    setPromotePassword('');
  }

  return (
    <aside className="flex w-full shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm max-h-[calc(100vh-6rem)] lg:w-[400px]">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div className="min-w-0">
          {loading && !detail ? (
            <p className="text-sm text-slate-500">Cargando cliente…</p>
          ) : detail ? (
            <>
              <h2 className="truncate text-base font-semibold text-slate-900">
                {detail.name || detail.email}
              </h2>
              <p className="text-sm text-slate-500">{detail.email}</p>
            </>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {detail && (
        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
          <section className="space-y-1 text-sm">
            <p className="text-slate-600">
              {[detail.tipoDocumento, detail.document].filter(Boolean).join(' ') || '—'}
            </p>
            <p className="text-slate-600">{detail.phone || 'Sin teléfono'}</p>
            <p className="text-slate-600">{detail.city || 'Sin ciudad'}</p>
            <div className="flex flex-wrap gap-1 pt-1">
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
                {detail.hasAccount ? 'Cuenta' : 'Invitado'}
              </span>
              {detail.isAdmin && (
                <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs text-brand">
                  Admin
                </span>
              )}
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Pedidos
            </h3>
            <ul className="space-y-2">
              {detail.orders.map((o) => (
                <li
                  key={o.reference}
                  className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-900">{o.reference}</p>
                    <p className="text-xs text-slate-500">{formatDate(o.createdAt)}</p>
                  </div>
                  <p className="tabular-nums font-medium text-slate-900">
                    {formatPesos(o.totalPesos)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <CustomerPrivacyPanel email={detail.email} />

          <section className="space-y-2 border-t border-slate-100 pt-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Contraseña
            </h3>
            <p className="text-xs text-slate-500">
              {detail.hasAccount
                ? 'Asigna o cambia la contraseña de esta cuenta.'
                : 'Este comprador es invitado. Al asignar contraseña se crea su cuenta.'}
            </p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nueva contraseña"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
            />
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirmar contraseña"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => void handlePassword()}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            >
              Asignar contraseña
            </button>
          </section>

          {!detail.isAdmin && (
            <section className="space-y-2 border-t border-slate-100 pt-3">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Rol administrador
              </h3>
              {!detail.hasAccount ? (
                <p className="text-xs text-slate-500">
                  Asigna una contraseña primero para crear la cuenta y luego promover.
                </p>
              ) : (
                <>
                  <input
                    type="password"
                    value={promotePassword}
                    onChange={(e) => setPromotePassword(e.target.value)}
                    placeholder="Contraseña admin (si no tiene)"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handlePromote()}
                    className="w-full rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white hover:bg-brand/90 disabled:opacity-50"
                  >
                    Promover a administrador
                  </button>
                </>
              )}
            </section>
          )}

          {localError && <p className="text-sm text-red-600">{localError}</p>}
        </div>
      )}
    </aside>
  );
}
