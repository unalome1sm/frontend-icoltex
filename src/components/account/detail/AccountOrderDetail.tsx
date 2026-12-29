'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getImageDisplayUrl } from '@/lib/products';
import { useCart } from '@/contexts/CartContext';
import {
  ACCOUNT_STATUS_CLASS,
  ACCOUNT_STATUS_LABEL,
  downloadAccountOrderReceipt,
  fetchAccountOrder,
  formatAccountDate,
  formatAccountPesos,
  itemSummary,
  type AccountOrderDetail as AccountOrderDetailData,
} from '../accountApi';
import { OrderStatusStepper } from '../purchases/OrderStatusStepper';

export function AccountOrderDetail({ reference }: { reference: string }) {
  const { addItem } = useCart();
  const [order, setOrder] = useState<AccountOrderDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  useEffect(() => {
    fetchAccountOrder(reference)
      .then((data) => setOrder(data.order))
      .catch((err) => setError(err instanceof Error ? err.message : 'No se pudo cargar el pedido'))
      .finally(() => setLoading(false));
  }, [reference]);

  function handleReorder() {
    if (!order) return;
    for (const item of order.items) {
      addItem({
        productId: item.productId,
        nombre: item.nombre,
        imageUrl: item.imageUrl,
        precioMetro: item.unitPrice,
        quantity: item.quantity,
        measure: item.measure,
        color: item.color,
      });
    }
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Cargando pedido…</p>;
  }

  if (error || !order) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-red-600">{error || 'Pedido no encontrado'}</p>
        <Link href="/account" className="mt-4 inline-block text-sm text-slate-600 hover:underline">
          Volver a Mis compras
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link href="/account" className="text-sm text-slate-500 hover:underline">
            Mis compras
          </Link>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Pedido {order.reference}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{formatAccountDate(order.createdAt)}</p>
        </div>
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${ACCOUNT_STATUS_CLASS[order.uiStatus]}`}
        >
          {ACCOUNT_STATUS_LABEL[order.uiStatus]}
        </span>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <OrderStatusStepper status={order.uiStatus} />
        {(order.tccRemesa || order.tccLastStatusLabel) && (
          <div className="mt-4 text-sm text-slate-600">
            {order.tccRemesa && <p>Guía TCC: {order.tccRemesa}</p>}
            {order.tccLastStatusLabel && <p>Estado del envío: {order.tccLastStatusLabel}</p>}
          </div>
        )}
        {order.paymentStatus === 'APPROVED' && (
          <p className="mt-4 text-sm text-slate-600">
            {order.sapDocNum
              ? `Factura electrónica SAP: ${order.sapDocNum}`
              : 'La factura electrónica se emite después.'}
          </p>
        )}
        <ul className="mt-5 space-y-3">
          {order.items.map((item) => {
            const src = item.imageUrl ? getImageDisplayUrl(item.imageUrl) : '';
            return (
              <li key={`${item.productId}-${item.color ?? ''}`} className="flex items-center gap-3">
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt={item.nombre} className="h-14 w-14 rounded-md object-cover" />
                ) : (
                  <span className="h-14 w-14 rounded-md bg-slate-100" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{item.nombre}</p>
                  <p className="text-xs text-slate-500">{itemSummary(item)}</p>
                </div>
                <p className="text-sm font-medium tabular-nums text-slate-900">
                  {formatAccountPesos(item.lineTotal)}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm">
          <h2 className="font-semibold text-slate-900">Envío</h2>
          <p className="mt-2 text-slate-600">{order.shipping.direccion}</p>
          {order.shipping.apartamento && (
            <p className="text-slate-600">Apto {order.shipping.apartamento}</p>
          )}
          <p className="text-slate-600">
            {order.shipping.ciudad}, {order.shipping.departamento}
          </p>
          {order.shipping.notas && <p className="mt-2 text-slate-500">{order.shipping.notas}</p>}
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm">
          <h2 className="font-semibold text-slate-900">Totales</h2>
          <div className="mt-2 space-y-1 text-slate-600">
            <p className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatAccountPesos(order.subtotalPesos)}</span>
            </p>
            {(order.discountPesos ?? 0) > 0 && (
              <p className="flex justify-between">
                <span>Descuento</span>
                <span>- {formatAccountPesos(order.discountPesos ?? 0)}</span>
              </p>
            )}
            <p className="flex justify-between">
              <span>IVA</span>
              <span>{formatAccountPesos(order.ivaPesos)}</span>
            </p>
            <p className="flex justify-between">
              <span>Envío</span>
              <span>{formatAccountPesos(order.shippingCostPesos)}</span>
            </p>
            <p className="flex justify-between border-t border-slate-100 pt-2 font-semibold text-slate-900">
              <span>Total</span>
              <span>{formatAccountPesos(order.totalPesos)}</span>
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        {order.paymentStatus === 'APPROVED' && (
          <button
            type="button"
            disabled={downloading}
            onClick={() => {
              setDownloading(true);
              setDownloadError('');
              void downloadAccountOrderReceipt(order.reference)
                .catch((err: unknown) => {
                  setDownloadError(
                    err instanceof Error ? err.message : 'No se pudo descargar el comprobante'
                  );
                })
                .finally(() => setDownloading(false));
            }}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            {downloading ? 'Generando comprobante…' : 'Descargar comprobante'}
          </button>
        )}
        <button
          type="button"
          onClick={handleReorder}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90"
        >
          Volver a comprar
        </button>
      </div>
      {downloadError && <p className="text-sm text-red-600">{downloadError}</p>}
    </div>
  );
}
