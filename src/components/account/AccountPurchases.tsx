'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import {
  fetchAccountOrders,
  isActiveOrder,
  type AccountOrderSummary,
} from './accountApi';
import { ActiveOrderCard } from './purchases/ActiveOrderCard';
import { PurchasesHistory } from './purchases/PurchasesHistory';

export function AccountPurchases() {
  const { addItem } = useCart();
  const [orders, setOrders] = useState<AccountOrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAccountOrders()
      .then((data) => setOrders(data.orders || []))
      .catch((err) => setError(err instanceof Error ? err.message : 'Error al cargar tus compras'))
      .finally(() => setLoading(false));
  }, []);

  function handleReorder(order: AccountOrderSummary) {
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
    return <p className="text-sm text-slate-500">Cargando tus compras…</p>;
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">{error}</div>
    );
  }

  const activeOrder = orders.find((order) => isActiveOrder(order.uiStatus)) ?? null;
  const history = orders.filter((order) => order.reference !== activeOrder?.reference);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Mis compras</h1>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">Aún no tienes compras.</p>
          <Link
            href="/shop"
            className="mt-4 inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90"
          >
            Ir a la tienda
          </Link>
        </div>
      ) : (
        <>
          {activeOrder && <ActiveOrderCard order={activeOrder} />}
          <PurchasesHistory orders={history} onReorder={handleReorder} />
        </>
      )}
    </div>
  );
}
