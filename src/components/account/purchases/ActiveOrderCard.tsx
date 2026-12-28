'use client';

import Link from 'next/link';
import { getImageDisplayUrl } from '@/lib/products';
import {
  ACCOUNT_STATUS_CLASS,
  ACCOUNT_STATUS_LABEL,
  formatAccountPesos,
  itemSummary,
  type AccountOrderSummary,
} from '../accountApi';
import { OrderStatusStepper } from './OrderStatusStepper';

function activeTitle(status: AccountOrderSummary['uiStatus']) {
  if (status === 'pending_payment') return 'Tu pedido está pendiente de pago';
  if (status === 'shipped') return 'Tu pedido va en camino';
  return 'Estamos preparando tu pedido';
}

export function ActiveOrderCard({ order }: { order: AccountOrderSummary }) {
  const firstItems = order.items.slice(0, 4);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{activeTitle(order.uiStatus)}</h2>
          <p className="mt-1 text-sm text-slate-500">Pedido {order.reference}</p>
        </div>
        <Link
          href={`/account/orders/${encodeURIComponent(order.reference)}`}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90"
        >
          Ver compra
        </Link>
      </div>

      {order.uiStatus === 'pending_payment' ? (
        <span
          className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${ACCOUNT_STATUS_CLASS[order.uiStatus]}`}
        >
          {ACCOUNT_STATUS_LABEL[order.uiStatus]}
        </span>
      ) : (
        <div className="mt-5">
          <OrderStatusStepper status={order.uiStatus} />
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex -space-x-2">
            {firstItems.map((item) => {
              const src = item.imageUrl ? getImageDisplayUrl(item.imageUrl) : '';
              return src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`${item.productId}-${item.color ?? ''}`}
                  src={src}
                  alt={item.nombre}
                  className="h-12 w-12 rounded-md border border-white object-cover"
                />
              ) : (
                <span
                  key={`${item.productId}-${item.color ?? ''}`}
                  className="h-12 w-12 rounded-md border border-white bg-slate-100"
                />
              );
            })}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">
              {order.items[0]?.nombre ?? 'Pedido'}
              {order.items.length > 1 ? ` y ${order.items.length - 1} más` : ''}
            </p>
            {order.items[0] && (
              <p className="text-xs text-slate-500">{itemSummary(order.items[0])}</p>
            )}
          </div>
        </div>
        <p className="text-base font-semibold tabular-nums text-slate-900">
          {formatAccountPesos(order.totalPesos)}
        </p>
      </div>
    </section>
  );
}
