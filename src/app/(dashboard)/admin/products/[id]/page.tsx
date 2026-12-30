"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AdminGroupProductDetail,
  AdminSkuProductDetail,
  type AdminSkuProduct,
} from "@/components/admin/catalog";
import { getApiUrl, getAuthHeaders } from "@/lib/api";
import { fetchGroupedProductByGroupId, isMongoObjectId } from "@/lib/catalog";
import type { GroupedProductRow } from "@/lib/catalog";

type ProductDetailResult = {
  id: string;
  group: GroupedProductRow | null;
  sku: AdminSkuProduct | null;
  error: string;
};

export default function AdminProductDetailPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? decodeURIComponent(params.id) : "";

  const [result, setResult] = useState<ProductDetailResult | null>(null);

  const isSkuRoute = isMongoObjectId(id);

  const current = result?.id === id ? result : null;
  const loading = Boolean(id) && !current;
  const error = id ? (current?.error ?? "") : "ID no válido";
  const group = current?.group ?? null;
  const sku = current?.sku ?? null;

  useEffect(() => {
    if (!id) return;

    let cancelled = false;
    const settle = (next: Partial<Omit<ProductDetailResult, "id">>) => {
      if (!cancelled) setResult({ id, group: null, sku: null, error: "", ...next });
    };

    if (isSkuRoute) {
      fetch(getApiUrl(`/api/products/${id}`), {
        credentials: "include",
        headers: getAuthHeaders(),
      })
        .then((res) => res.json())
        .then((data: AdminSkuProduct & { error?: string }) => {
          if (data.error) throw new Error(data.error);
          settle({ sku: data });
        })
        .catch((e) => settle({ error: e instanceof Error ? e.message : "Error al cargar SKU" }));
    } else {
      fetchGroupedProductByGroupId(id)
        .then((data) => settle({ group: data }))
        .catch((e) => settle({ error: e instanceof Error ? e.message : "Grupo no encontrado" }));
    }

    return () => {
      cancelled = true;
    };
  }, [id, isSkuRoute]);

  if (loading) {
    return (
      <div className="space-y-4 py-8">
        <p className="text-slate-500">Cargando…</p>
        <Link href="/admin/products" className="text-sm text-slate-600 hover:underline">
          ← Volver al catálogo
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4 rounded-lg border border-red-200 bg-red-50 p-6">
        <p className="text-red-600">{error}</p>
        <Link href="/admin/products" className="text-sm text-slate-600 hover:underline">
          ← Volver al catálogo
        </Link>
      </div>
    );
  }

  if (isSkuRoute && sku) {
    return <AdminSkuProductDetail product={sku} />;
  }

  if (group) {
    return <AdminGroupProductDetail group={group} />;
  }

  return (
    <div className="space-y-4">
      <p className="text-slate-500">No encontrado.</p>
      <Link href="/admin/products" className="text-sm text-slate-600 hover:underline">
        ← Volver al catálogo
      </Link>
    </div>
  );
}
