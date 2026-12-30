'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { AdminCatalogGroupThumbnail } from '@/components/admin/catalog';
import {
  downloadOrderLabel,
  downloadOrderReceipt,
  resendOrderReceipt,
  UI_STATUS_CLASS,
  UI_STATUS_LABEL,
  type AdminOrderDetail,
  type FulfillmentStatus,
} from '../salesApi';
import { DispatchReconciliationPanel } from './DispatchReconciliationPanel';

function formatPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPaidLabel(detail: AdminOrderDetail) {
  if (detail.paymentStatus !== 'APPROVED') {
    if (detail.paymentStatus === 'PENDING') return 'Pago pendiente';
    return detail.statusMessage || 'Sin pago aprobado';
  }
  const d = new Date(detail.paidAt ?? detail.createdAt);
  const time = new Intl.DateTimeFormat('es-CO', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
  const day = new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
  }).format(d);
  return `Pagado ${day} a las ${time}`;
}

function measureLabel(measure: string, quantity: number) {
  if (measure === 'metro') return `${quantity} m`;
  if (measure === 'rollo') return `${quantity} rollo${quantity === 1 ? '' : 's'}`;
  if (measure === 'peso') return `${quantity} kg`;
  return String(quantity);
}

export function OrderDetailDrawer({
  detail,
  loading,
  advancing,
  canceling,
  cancelError,
  onClose,
  onAdvance,
  onCancelDispatch,
  onReconciled,
}: {
  detail: AdminOrderDetail | null;
  loading: boolean;
  advancing: boolean;
  canceling: boolean;
  cancelError: string;
  onClose: () => void;
  onAdvance: (status: FulfillmentStatus) => void;
  onCancelDispatch: () => void;
  onReconciled: (detail: AdminOrderDetail) => void;
}) {
  const [printing, setPrinting] = useState(false);
  const [printError, setPrintError] = useState('');
  const [printingReceipt, setPrintingReceipt] = useState(false);
  const [receiptError, setReceiptError] = useState('');
  const [resendingReceipt, setResendingReceipt] = useState(false);
  const [receiptNotice, setReceiptNotice] = useState('');
  const [invoiceEmailError, setInvoiceEmailError] = useState(detail?.invoiceEmailError ?? '');
  const [confirmCancel, setConfirmCancel] = useState(false);

  const detailKey = JSON.stringify([
    detail?.reference,
    detail?.tccRemesa,
    detail?.fulfillmentStatus,
    detail?.invoiceEmailError,
  ]);
  const [prevDetailKey, setPrevDetailKey] = useState(detailKey);
  if (detailKey !== prevDetailKey) {
    setPrevDetailKey(detailKey);
    setPrintError('');
    setPrinting(false);
    setPrintingReceipt(false);
    setReceiptError('');
    setResendingReceipt(false);
    setReceiptNotice('');
    setInvoiceEmailError(detail?.invoiceEmailError ?? '');
    setConfirmCancel(false);
  }

  if (!detail && !loading) return null;

  const customerName = detail
    ? detail.customer.razonSocial?.trim() ||
      [detail.customer.nombre, detail.customer.apellidos].filter(Boolean).join(' ')
    : '';

  const address = detail
    ? [
        detail.shipping.direccion,
        detail.shipping.apartamento,
        detail.shipping.ciudad,
        detail.shipping.departamento,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  return (
    <aside className="flex w-full shrink-0 flex-col border border-slate-200 bg-white shadow-sm lg:w-[380px] rounded-xl overflow-hidden max-h-[calc(100vh-6rem)]">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div>
          {loading && !detail ? (
            <p className="text-sm text-slate-500">Cargando pedido…</p>
          ) : detail ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-slate-900">
                  {detail.reference}
                </h2>
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${UI_STATUS_CLASS[detail.uiStatus]}`}
                >
                  {UI_STATUS_LABEL[detail.uiStatus]}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{formatPaidLabel(detail)}</p>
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
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
          {detail.welcomeDiscountReview && (
            <p role="note" className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              <strong>Revisar descuento:</strong> {detail.welcomeDiscountReview.reason}
              {detail.welcomeDiscountReview.conflictReference
                ? ` (${detail.welcomeDiscountReview.conflictReference})`
                : ''}
              .
            </p>
          )}

          {detail.tccDispatchStatus === 'reconciliation' && (
            <DispatchReconciliationPanel
              key={detail.reference}
              detail={detail}
              onResolved={onReconciled}
            />
          )}

          {detail.nextFulfillmentStatus && detail.nextFulfillmentLabel && (
            <button
              type="button"
              disabled={advancing}
              onClick={() => onAdvance(detail.nextFulfillmentStatus!)}
              className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white hover:bg-brand/90 disabled:opacity-50"
            >
              {advancing ? 'Actualizando…' : detail.nextFulfillmentLabel}
            </button>
          )}

          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Productos
            </h3>
            <ul className="space-y-3">
              {detail.items.map((item, idx) => (
                <li key={`${item.productId}-${idx}`} className="flex gap-3">
                  <AdminCatalogGroupThumbnail
                    url={item.imageUrl}
                    alt={item.nombre}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {item.nombre}
                    </p>
                    <p className="text-xs text-slate-500">
                      {[item.color, item.productId].filter(Boolean).join(' · ')}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {measureLabel(item.measure, item.quantity)} ×{' '}
                      {formatPesos(item.unitPrice)}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-medium tabular-nums text-slate-900">
                    {formatPesos(item.lineTotal)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-1.5 border-t border-slate-100 pt-3 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPesos(detail.subtotalPesos)}</span>
            </div>
            {(detail.discountPesos ?? 0) > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Descuento</span>
                <span className="tabular-nums">- {formatPesos(detail.discountPesos ?? 0)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>IVA</span>
              <span className="tabular-nums">{formatPesos(detail.ivaPesos)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Envío</span>
              <span className="tabular-nums">
                {detail.shippingCostPesos <= 0
                  ? 'Gratis'
                  : formatPesos(detail.shippingCostPesos)}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2 font-semibold text-slate-900">
              <span>Total</span>
              <span className="tabular-nums">{formatPesos(detail.totalPesos)}</span>
            </div>
          </section>

          <section>
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Cliente
            </h3>
            <p className="text-sm font-medium text-slate-900">{customerName}</p>
            <p className="text-sm text-slate-600">{detail.customer.email}</p>
            <p className="text-sm text-slate-600">
              {detail.customer.movil || detail.customer.telefono}
            </p>
          </section>

          <section>
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Entrega
            </h3>
            <p className="text-sm text-slate-700">{address || '—'}</p>
            {detail.shipping.notas && (
              <p className="mt-1 text-xs text-slate-500">{detail.shipping.notas}</p>
            )}
          </section>

          <section>
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Despacho TCC
            </h3>
            <p className="text-sm text-slate-700">
              Guía: {detail.tccRemesa || 'Sin guía'}
            </p>
            <p className="text-sm text-slate-600">
              Bodega: {detail.originWarehouseName || detail.originWarehouse || '—'}
            </p>
            {detail.tccLastStatusLabel && (
              <p className="text-sm text-slate-600">Estado TCC: {detail.tccLastStatusLabel}</p>
            )}
            {detail.tccNovedad?.descripcion && (
              <p className="mt-1 text-xs text-amber-700">Novedad: {detail.tccNovedad.descripcion}</p>
            )}
            {detail.tccDispatchError && detail.tccDispatchStatus !== 'reconciliation' && (
              <p className="mt-1 text-xs text-red-600">{detail.tccDispatchError}</p>
            )}
            {detail.tccLastReconciliation && (
              <p className="mt-1 break-words text-xs text-slate-500">
                {detail.tccLastReconciliation.action === 'link'
                  ? `Guía ${detail.tccLastReconciliation.remesa} registrada manualmente`
                  : 'Guía nueva autorizada'}{' '}
                por {detail.tccLastReconciliation.adminEmail} el{' '}
                {new Date(detail.tccLastReconciliation.at).toLocaleString('es-CO', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            )}
            {detail.tccRemesa && (
              <button
                type="button"
                disabled={printing}
                onClick={() => {
                  setPrinting(true);
                  setPrintError('');
                  void downloadOrderLabel(detail.reference)
                    .catch((err: unknown) => {
                      setPrintError(
                        err instanceof Error ? err.message : 'No se pudo imprimir el rótulo'
                      );
                    })
                    .finally(() => setPrinting(false));
                }}
                className="mt-3 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                {printing ? 'Generando rótulo…' : 'Imprimir rótulo'}
              </button>
            )}
            {printError && <p className="mt-1 text-xs text-red-600">{printError}</p>}
            {detail.fulfillmentStatus === 'ready_to_ship' && detail.tccRemesa && (
              <div className="mt-3 space-y-2">
                {!confirmCancel ? (
                  <button
                    type="button"
                    disabled={canceling || advancing}
                    onClick={() => setConfirmCancel(true)}
                    className="w-full rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    Anular guía
                  </button>
                ) : (
                  <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-3">
                    <p className="text-xs text-red-800">
                      Anular la guía {detail.tccRemesa} cancela el despacho en TCC. El pago
                      del cliente se mantiene.
                    </p>
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        disabled={canceling}
                        onClick={() => setConfirmCancel(false)}
                        className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                      >
                        Volver
                      </button>
                      <button
                        type="button"
                        disabled={canceling}
                        onClick={onCancelDispatch}
                        className="flex-1 rounded-lg bg-red-700 px-3 py-2 text-sm font-medium text-white hover:bg-red-800 disabled:opacity-50"
                      >
                        {canceling ? 'Anulando…' : 'Confirmar anulación'}
                      </button>
                    </div>
                  </div>
                )}
                {cancelError && <p className="text-xs text-red-600">{cancelError}</p>}
              </div>
            )}
          </section>

          <section>
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Pago
            </h3>
            <p className="text-sm text-slate-700">
              {detail.paymentMethodType
                ? `${detail.paymentMethodType}${
                    detail.paymentStatus === 'APPROVED' ? ', aprobado' : ''
                  }`
                : detail.paymentStatus}
            </p>
            {detail.paymentStatus === 'APPROVED' && (
              <p className="mt-1 text-sm text-slate-600">
                {detail.sapDocNum
                  ? `Factura electrónica SAP: ${detail.sapDocNum}`
                  : 'La factura electrónica se emite después.'}
              </p>
            )}
            {detail.paymentStatus === 'APPROVED' && (
              <div className="mt-3 space-y-2">
                <button
                  type="button"
                  disabled={printingReceipt}
                  onClick={() => {
                    setPrintingReceipt(true);
                    setReceiptError('');
                    void downloadOrderReceipt(detail.reference)
                      .catch((err: unknown) => {
                        setReceiptError(
                          err instanceof Error
                            ? err.message
                            : 'No se pudo imprimir el comprobante'
                        );
                      })
                      .finally(() => setPrintingReceipt(false));
                  }}
                  className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  {printingReceipt ? 'Generando comprobante…' : 'Imprimir comprobante'}
                </button>
                <button
                  type="button"
                  disabled={resendingReceipt}
                  onClick={() => {
                    setResendingReceipt(true);
                    setReceiptError('');
                    setReceiptNotice('');
                    void resendOrderReceipt(detail.reference)
                      .then(() => {
                        setInvoiceEmailError('');
                        setReceiptNotice('Comprobante reenviado');
                      })
                      .catch((err: unknown) => {
                        const message =
                          err instanceof Error
                            ? err.message
                            : 'No se pudo reenviar el comprobante';
                        setInvoiceEmailError(message);
                        setReceiptError(message);
                      })
                      .finally(() => setResendingReceipt(false));
                  }}
                  className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  {resendingReceipt ? 'Reenviando…' : 'Reenviar comprobante'}
                </button>
                {invoiceEmailError &&
                  (detail.invoiceEmailStatus === 'uncertain' ? (
                    <p className="text-xs text-amber-700">
                      No se pudo confirmar si el comprobante llegó ({invoiceEmailError}). Verifica
                      con el cliente antes de reenviarlo.
                    </p>
                  ) : (
                    <p className="text-xs text-red-600">
                      El último envío del comprobante falló: {invoiceEmailError}
                    </p>
                  ))}
                {receiptNotice && (
                  <p className="text-xs text-emerald-700">{receiptNotice}</p>
                )}
                {receiptError && <p className="text-xs text-red-600">{receiptError}</p>}
              </div>
            )}
          </section>
        </div>
      )}
    </aside>
  );
}
