import {
  createOrderAndGetWompiCheckout,
  fetchOrderByReference,
  readOrderLookupToken,
  type WompiCheckoutResponse,
} from "../wompiCheckout";
import {
  clearCheckoutAttempt,
  currentAttemptKey,
  fingerprintAttempt,
  rememberAttemptReference,
  renewAttemptKey,
  repricedAttemptReference,
  storedAttemptReference,
  type CheckoutAttemptPayload,
} from "./attemptStorage";

export type CheckoutAttemptResult =
  | { status: "ready"; response: WompiCheckoutResponse }
  | { status: "already_paid"; reference: string };

const RENEWABLE_CODES = new Set(["CHECKOUT_ATTEMPT_CLOSED", "IDEMPOTENCY_CONFLICT"]);

type ConflictError = { code?: string; payload?: { reference?: string } };

function conflictOf(error: unknown): ConflictError {
  return error && typeof error === "object" ? (error as ConflictError) : {};
}

async function isPaid(reference: string): Promise<boolean> {
  try {
    const { order } = await fetchOrderByReference(reference, readOrderLookupToken(reference));
    return order.status === "APPROVED";
  } catch {
    return false;
  }
}

/**
 * Creates the order for this checkout, reusing the key of an identical
 * pending attempt. A closed or mismatched attempt is renewed once.
 */
export async function submitCheckoutAttempt(
  payload: CheckoutAttemptPayload,
  userId?: string,
): Promise<CheckoutAttemptResult> {
  const fingerprint = await fingerprintAttempt(payload, userId);

  // Paying consumes the welcome discount, so the same purchase is quoted higher.
  const previous = repricedAttemptReference(fingerprint);
  if (previous && (await isPaid(previous))) {
    clearCheckoutAttempt();
    return { status: "already_paid", reference: previous };
  }

  const send = async (idempotencyKey: string): Promise<CheckoutAttemptResult> => {
    try {
      const response = await createOrderAndGetWompiCheckout({ ...payload, idempotencyKey });
      rememberAttemptReference(idempotencyKey, response.order.reference);
      return { status: "ready", response };
    } catch (error) {
      const { code, payload: body } = conflictOf(error);
      const reference = body?.reference || storedAttemptReference();
      if (code !== "ORDER_ALREADY_PAID" || !reference) throw error;
      clearCheckoutAttempt();
      return { status: "already_paid", reference };
    }
  };

  try {
    return await send(currentAttemptKey(fingerprint));
  } catch (error) {
    if (!RENEWABLE_CODES.has(conflictOf(error).code ?? "")) throw error;
    return send(renewAttemptKey(fingerprint));
  }
}
