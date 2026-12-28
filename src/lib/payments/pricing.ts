/** Mirror of backend pricing rules for checkout preview before/with quote. */

export const IVA_RATE = 0.19;
export const FREE_SHIPPING_SUBTOTAL_PESOS = 1_000_000;

export function computeIvaPesos(subtotalSinIva: number): number {
  if (!Number.isFinite(subtotalSinIva) || subtotalSinIva <= 0) return 0;
  return Math.round(subtotalSinIva * IVA_RATE);
}
