import { apiFetch } from "@/lib/api";

export type ShippingQuoteItemPayload = {
  productId: string;
  quantity: number;
  measure: "metro" | "rollo" | "peso";
  precioMetro: number;
};

export type ShippingQuoteOrigin = {
  warehouseCode: string;
  warehouseName?: string;
  municipio?: string;
  origenDane: string;
  origenDaneTcc: string;
  originSource: "warehouse";
};

export type ShippingQuoteResponse = {
  shippingCostPesos: number;
  shippingCostCents: number;
  idliquidacion: string;
  totalPesoreal: number;
  totalPesovolumen: number;
  subtotalPesos: number;
  discountPesos?: number;
  discountRate?: number;
  ivaPesos: number;
  /** True when subtotal sin IVA >= $1M — customer shipping is $0 */
  shippingWaived: boolean;
  totalPesos: number;
  quoteId: string;
  expiresAt: string;
  /** Origen automático (almacén SAP o fallback env). No se muestra selector al usuario. */
  origin?: ShippingQuoteOrigin;
};

export async function fetchShippingQuote(input: {
  codigoDane: string;
  items: ShippingQuoteItemPayload[];
  tipoDocumento?: string;
  numeroDocumento?: string;
}): Promise<ShippingQuoteResponse> {
  return apiFetch<ShippingQuoteResponse>("/api/shipping/quote", {
    method: "POST",
    body: {
      codigoDane: input.codigoDane,
      items: input.items,
      tipoDocumento: input.tipoDocumento,
      numeroDocumento: input.numeroDocumento,
    },
  });
}
