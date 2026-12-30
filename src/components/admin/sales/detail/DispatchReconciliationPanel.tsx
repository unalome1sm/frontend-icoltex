'use client';

import { useState, type FormEvent } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  authorizeNewDispatchGuide,
  linkDispatchGuide,
  type AdminOrderDetail,
} from '../salesApi';

type Props = {
  detail: AdminOrderDetail;
  onResolved: (detail: AdminOrderDetail) => void;
};

type Action = 'link' | 'authorize';

function formatAttempt(value: string) {
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

export function DispatchReconciliationPanel({ detail, onResolved }: Props) {
  const [guide, setGuide] = useState(detail.tccUnconfirmedRemesa ?? '');
  const [confirmed, setConfirmed] = useState(false);
  const [pending, setPending] = useState<Action | null>(null);
  const [error, setError] = useState('');

  async function run(action: Action) {
    setPending(action);
    setError('');
    try {
      const updated =
        action === 'link'
          ? await linkDispatchGuide(detail.reference, guide.trim())
          : await authorizeNewDispatchGuide(detail.reference);
      onResolved(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo conciliar el despacho');
    } finally {
      setPending(null);
    }
  }

  function handleLink(event: FormEvent) {
    event.preventDefault();
    if (guide.trim() && !pending) void run('link');
  }

  return (
    <section
      aria-labelledby="dispatch-reconciliation-title"
      className="space-y-3 rounded-lg border border-amber-200 bg-amber-50 p-3"
    >
      <div className="space-y-1">
        <h3
          id="dispatch-reconciliation-title"
          className="flex items-center gap-1.5 text-sm font-semibold text-amber-900"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />
          Despacho por conciliar
        </h3>
        <p className="text-xs text-amber-900">
          TCC no confirmó si creó la guía. Busca en TCC la referencia{' '}
          <strong className="[overflow-wrap:anywhere]">{detail.reference}</strong> antes de continuar.
        </p>
        {detail.tccDispatchAttemptAt && (
          <p className="text-xs text-amber-800">
            Intento: {formatAttempt(detail.tccDispatchAttemptAt)}
          </p>
        )}
        {detail.tccDispatchError && (
          <p className="break-words text-xs text-amber-800">{detail.tccDispatchError}</p>
        )}
      </div>

      <form onSubmit={handleLink} className="space-y-2">
        <label htmlFor="dispatch-guide" className="block text-xs font-medium text-slate-800">
          Si la guía existe, registra su número
        </label>
        <input
          id="dispatch-guide"
          value={guide}
          onChange={(event) => setGuide(event.target.value)}
          disabled={pending !== null}
          maxLength={30}
          autoComplete="off"
          placeholder="Número de guía TCC"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        />
        <button
          type="submit"
          disabled={!guide.trim() || pending !== null}
          className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90 disabled:opacity-50"
        >
          {pending === 'link' ? 'Verificando en TCC…' : 'Registrar guía existente'}
        </button>
      </form>

      <div className="space-y-2 border-t border-amber-200 pt-3">
        <label className="flex items-start gap-2 text-xs text-slate-800">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
            disabled={pending !== null}
            className="mt-0.5"
          />
          Revisé en TCC y confirmo que no se creó ninguna guía para este pedido.
        </label>
        <button
          type="button"
          disabled={!confirmed || pending !== null}
          onClick={() => void run('authorize')}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {pending === 'authorize' ? 'Autorizando…' : 'Autorizar una guía nueva'}
        </button>
      </div>

      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}
