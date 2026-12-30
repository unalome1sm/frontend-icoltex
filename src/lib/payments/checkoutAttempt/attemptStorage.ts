import type { CreateOrderPayload } from "../wompiCheckout";

export type CheckoutAttemptPayload = Omit<CreateOrderPayload, "idempotencyKey">;

export type AttemptFingerprint = {
  /** Every field bound to the key. */
  full: string;
  /** Same purchase regardless of the total, which changes once it is paid. */
  purchase: string;
};

type StoredAttempt = { fingerprint: string; purchase?: string; key: string; reference?: string };

const STORAGE_KEY = "icoltex_checkout_idempotency";

function toHex(byte: number): string {
  return byte.toString(16).padStart(2, "0");
}

function sortedFields(record: Record<string, unknown>) {
  return Object.keys(record)
    .sort()
    .map((field) => [field, String(record[field] ?? "").trim()]);
}

/** Mirrors the data the backend binds to an idempotency key (`quoteId` excluded). */
function purchaseParts(payload: CheckoutAttemptPayload, userId?: string): unknown[] {
  return [
    userId ?? "guest",
    sortedFields(payload.customer),
    sortedFields(payload.billing),
    sortedFields(payload.shipping),
    payload.items
      .map((item) => JSON.stringify([item.productId, item.quantity, item.measure, item.color ?? ""]))
      .sort(),
  ];
}

async function sha256(value: unknown): Promise<string> {
  const data = new TextEncoder().encode(JSON.stringify(value));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), toHex).join("");
}

/** Returns undefined outside secure contexts, where Web Crypto is unavailable. */
export async function fingerprintAttempt(
  payload: CheckoutAttemptPayload,
  userId?: string,
): Promise<AttemptFingerprint | undefined> {
  if (!globalThis.crypto?.subtle) return undefined;
  const parts = purchaseParts(payload, userId);
  const [full, purchase] = await Promise.all([
    sha256([...parts, Math.round(payload.acceptedTotalPesos)]),
    sha256(parts),
  ]);
  return { full, purchase };
}

function readAttempt(): StoredAttempt | undefined {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAttempt) : undefined;
  } catch {
    return undefined;
  }
}

function writeAttempt(attempt: StoredAttempt) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attempt));
  } catch {
    // Storage unavailable: the key only lives for this request.
  }
}

function newKey(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), toHex).join("");
}

export function renewAttemptKey(fingerprint: AttemptFingerprint | undefined): string {
  const key = newKey();
  if (fingerprint) {
    writeAttempt({ fingerprint: fingerprint.full, purchase: fingerprint.purchase, key });
  }
  return key;
}

export function currentAttemptKey(fingerprint: AttemptFingerprint | undefined): string {
  const stored = readAttempt();
  if (fingerprint && stored?.fingerprint === fingerprint.full && stored.key) return stored.key;
  return renewAttemptKey(fingerprint);
}

/** Earlier order for this same purchase whose total has since changed. */
export function repricedAttemptReference(
  fingerprint: AttemptFingerprint | undefined,
): string | undefined {
  const stored = readAttempt();
  if (!fingerprint || stored?.purchase !== fingerprint.purchase) return undefined;
  return stored.fingerprint === fingerprint.full ? undefined : stored.reference;
}

export function rememberAttemptReference(key: string, reference: string) {
  const stored = readAttempt();
  if (stored?.key === key) writeAttempt({ ...stored, reference });
}

export function storedAttemptReference(): string | undefined {
  return readAttempt()?.reference;
}

export function clearCheckoutAttempt() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** Clears the attempt once its payment ended, keeping a newer attempt intact. */
export function finishCheckoutAttempt(reference: string) {
  const stored = readAttempt();
  if (stored?.reference && stored.reference !== reference) return;
  clearCheckoutAttempt();
}
