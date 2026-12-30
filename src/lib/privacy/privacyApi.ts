import { apiFetch, getApiUrl, getAuthHeaders } from "@/lib/api";
import { PRIVACY_POLICY_VERSION } from "./config";
import { isUnsupportedError } from "./consent";

export type ConsentPurpose = "data_processing" | "purchase_terms" | "marketing";
export type ConsentAction = "granted" | "revoked";
export type ConsentSource =
  | "register"
  | "google"
  | "checkout"
  | "contact"
  | "account"
  | "unsubscribe_link";

export type PrivacyState = {
  email: string;
  policy: {
    currentVersion: string;
    accepted: boolean;
    acceptedVersion: string | null;
    acceptedAt: string | null;
  };
  marketing: {
    subscribed: boolean;
    status: "subscribed" | "unsubscribed" | "none";
    changedAt: string | null;
  };
};

export type ConsentHistoryEntry = {
  id: string;
  purpose: ConsentPurpose;
  action: ConsentAction;
  version: string;
  source: ConsentSource;
  emailVerified: boolean;
  orderReference: string | null;
  occurredAt: string;
};

export type CustomerPrivacy = PrivacyState & { history: ConsentHistoryEntry[] };

/** Resolves to null when the backend does not offer the endpoint yet. */
async function fetchIfSupported<T>(path: string): Promise<T | null> {
  try {
    return await apiFetch<T>(path);
  } catch (error) {
    if (isUnsupportedError(error)) return null;
    throw error;
  }
}

export function fetchAccountPrivacy(): Promise<PrivacyState | null> {
  return fetchIfSupported<PrivacyState>("/api/account/privacy");
}

export function updateAccountPrivacy(changes: {
  dataProcessing?: true;
  marketing?: boolean;
}): Promise<PrivacyState> {
  return apiFetch<PrivacyState>("/api/account/privacy", {
    method: "PUT",
    body: { consent: { ...changes, policyVersion: PRIVACY_POLICY_VERSION } },
  });
}

export async function unsubscribeMarketing(token: string): Promise<void> {
  await apiFetch("/api/privacy/unsubscribe", { method: "POST", body: { token } });
}

export function fetchCustomerPrivacy(email: string): Promise<CustomerPrivacy | null> {
  return fetchIfSupported<CustomerPrivacy>(
    `/api/admin/privacy/customers/${encodeURIComponent(email)}`,
  );
}

export function fetchSubscribersSummary(): Promise<{ activeCount: number } | null> {
  return fetchIfSupported<{ activeCount: number }>("/api/admin/privacy/subscribers");
}

export async function downloadSubscribersCsv(): Promise<void> {
  const res = await fetch(getApiUrl("/api/admin/privacy/subscribers/export"), {
    credentials: "include",
    headers: getAuthHeaders(),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || "No se pudieron exportar los suscriptores");
  }
  const objectUrl = URL.createObjectURL(await res.blob());
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = "suscriptores-icoltex.csv";
  link.click();
  URL.revokeObjectURL(objectUrl);
}
