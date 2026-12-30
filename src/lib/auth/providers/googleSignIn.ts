import { apiFetch } from "@/lib/api";
import type { ConsentPayload } from "@/lib/privacy";
import { setAuthToken } from "../session/session";

export type GoogleAuthResponse = {
  message: string;
  token?: string;
  user?: { id: string; email: string; nombre?: string };
  isNewUser?: boolean;
  welcomeDiscountCode?: string;
};

export async function authenticateWithGoogleIdToken(
  idToken: string,
  consent?: ConsentPayload,
): Promise<GoogleAuthResponse> {
  const data = await apiFetch<GoogleAuthResponse>("/api/auth/google", {
    method: "POST",
    // `consentFlow` tells the backend this client can ask new users for consent.
    body: { idToken, consentFlow: true, consent },
  });

  if (data.token) {
    setAuthToken(data.token);
  }

  return data;
}

/** Reads the unverified email of a Google id token, only to guide the UI. */
export function readGoogleTokenEmail(idToken: string): string | undefined {
  try {
    const encoded = idToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
    const claims = JSON.parse(new TextDecoder().decode(bytes)) as { email?: unknown };
    return typeof claims.email === "string" ? claims.email.toLowerCase() : undefined;
  } catch {
    return undefined;
  }
}
