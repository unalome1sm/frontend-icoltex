'use client';

import { Search } from 'lucide-react';
import type { CustomerAccountFilter, CustomerAdminFilter } from '../customersApi';

export function CustomersToolbar({
  q,
  onQChange,
  account,
  onAccountChange,
  admin,
  onAdminChange,
}: {
  q: string;
  onQChange: (v: string) => void;
  account: CustomerAccountFilter;
  onAccountChange: (v: CustomerAccountFilter) => void;
  admin: CustomerAdminFilter;
  onAdminChange: (v: CustomerAdminFilter) => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => onQChange(e.target.value)}
            placeholder="Buscar nombre, email o documento"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-brand/30"
          />
        </div>
        <select
          value={account}
          onChange={(e) => onAccountChange(e.target.value as CustomerAccountFilter)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-brand/30"
          aria-label="Tipo de cuenta"
        >
          <option value="all">Todas las cuentas</option>
          <option value="account">Con cuenta</option>
          <option value="guest">Invitados</option>
        </select>
        <select
          value={admin}
          onChange={(e) => onAdminChange(e.target.value as CustomerAdminFilter)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-brand/30"
          aria-label="Rol admin"
        >
          <option value="all">Todos los roles</option>
          <option value="yes">Administradores</option>
          <option value="no">Sin rol admin</option>
        </select>
      </div>
    </div>
  );
}
