'use client';

import { useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function AdminSyncPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState('');

  async function runVitrinaSync() {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await apiFetch('/api/sync/catalog-vitrina', { method: 'POST' });
      setResult(data as Record<string, unknown>);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al sincronizar');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="mb-4 text-base font-semibold text-slate-900">Sincronizar vitrina</h2>
      <p className="mb-6 text-sm text-slate-600">
        Actualiza el catálogo de tienda desde{' '}
        <code className="text-xs">info-items-x-ref</code> (grupos, variantes, precios, dimensiones y
        empaque). El cron ya lo corre periódicamente; usa este botón para forzar un sync manual.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => void runVitrinaSync()}
          disabled={loading}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? 'Sincronizando…' : 'Sincronizar vitrina'}
        </button>
      </div>
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {result && (
        <pre className="mt-4 overflow-auto rounded border border-slate-200 bg-slate-50 p-4 text-xs">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
      <p className="mt-6">
        <Link href="/admin" className="text-sm text-slate-600 hover:underline">
          ← Volver al panel
        </Link>
      </p>
    </div>
  );
}
