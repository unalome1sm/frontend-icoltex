'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getImageDisplayUrl } from '@/lib/products';
import {
  ACCOUNT_STATUS_CLASS,
  ACCOUNT_STATUS_LABEL,
  formatAccountDate,
  formatAccountPesos,
  itemSummary,
  type AccountOrderSummary,
} from '../accountApi';

const PAGE_SIZE = 10;

export function PurchasesHistory({
  orders,
  onReorder,
}: {
  orders: AccountOrderSummary[];
  onReorder: (order: AccountOrderSummary) => void;
}) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(orders.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageOrders = orders.slice(start, start + PAGE_SIZE);

  const [prevOrdersLength, setPrevOrdersLength] = useState(orders.length);
  if (orders.length !== prevOrdersLength) {
    setPrevOrdersLength(orders.length);
    setPage(1);
  }

  if (orders.length === 0) return null;

  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">Compras anteriores</h2>
      </div>
      <ul>
        {pageOrders.map((order) => {
          const first = order.items[0];
          const src = first?.imageUrl ? getImageDisplayUrl(first.imageUrl) : '';
          return (
            <li
              key={order.reference}
              className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 last:border-b-0 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt={first?.nombre ?? 'Producto'} className="h-14 w-14 rounded-md object-cover" />
                ) : (
                  <span className="h-14 w-14 rounded-md bg-slate-100" />
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {first?.nombre ?? 'Pedido'}
                    {order.items.length > 1 ? ` y ${order.items.length - 1} más` : ''}
                  </p>
                  <p className="text-xs text-slate-500">
                    {first ? `${itemSummary(first)} · ` : ''}
                    Pedido {formatAccountDate(order.createdAt)}
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex w-fit rounded-full px-2.5 py-1 text-xs font-medium ${ACCOUNT_STATUS_CLASS[order.uiStatus]}`}
              >
                {ACCOUNT_STATUS_LABEL[order.uiStatus]}
              </span>
              <p className="w-28 text-sm font-semibold tabular-nums text-slate-900 sm:text-right">
                {formatAccountPesos(order.totalPesos)}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onReorder(order)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Volver a comprar
                </button>
                <Link
                  href={`/account/orders/${encodeURIComponent(order.reference)}`}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Ver compra
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-500">
            Mostrando {start + 1}-{Math.min(start + PAGE_SIZE, orders.length)} de {orders.length}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage <= 1}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage >= totalPages}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
