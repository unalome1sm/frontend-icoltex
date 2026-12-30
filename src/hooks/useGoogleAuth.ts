"use client";

import { useCallback, useRef, useState } from "react";
import {
  authenticateWithGoogleIdToken,
  readGoogleTokenEmail,
  type GoogleAuthResponse,
} from "@/lib/auth";
import {
  buildConsentPayload,
  CONSENT_REQUIRED_MESSAGE,
  EMPTY_CONSENT,
  errorCode,
  isConsentOutdated,
  type ConsentChoices,
} from "@/lib/privacy";

export type GoogleConsentStep = {
  email?: string;
  choices: ConsentChoices;
  /** The token expired; a fresh one from Google is needed to finish. */
  expired: boolean;
  outdated: boolean;
};

export type GoogleConsentFlow = {
  step: GoogleConsentStep | null;
  loading: boolean;
  error: string;
  setChoices: (choices: ConsentChoices) => void;
  confirm: () => Promise<void>;
  retryWithToken: (idToken: string) => Promise<void>;
  cancel: () => void;
  setError: (message: string) => void;
};

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : "Error al iniciar sesión con Google";
}

export function useGoogleAuth(onSuccess?: (data: GoogleAuthResponse) => void) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<GoogleConsentStep | null>(null);
  // Kept in memory only while the person decides.
  const pendingToken = useRef<string | null>(null);

  const cancel = useCallback(() => {
    pendingToken.current = null;
    setStep(null);
    setError("");
  }, []);

  const signInWithGoogle = useCallback(
    async (idToken: string) => {
      setError("");
      setLoading(true);
      try {
        const data = await authenticateWithGoogleIdToken(idToken);
        onSuccess?.(data);
      } catch (err: unknown) {
        if (errorCode(err) === "CONSENT_REQUIRED") {
          pendingToken.current = idToken;
          setStep({
            email: readGoogleTokenEmail(idToken),
            choices: EMPTY_CONSENT,
            expired: false,
            outdated: false,
          });
          return;
        }
        setError(messageOf(err));
      } finally {
        setLoading(false);
      }
    },
    [onSuccess],
  );

  const finish = useCallback(
    async (idToken: string, current: GoogleConsentStep) => {
      setError("");
      setLoading(true);
      try {
        const data = await authenticateWithGoogleIdToken(idToken, buildConsentPayload(current.choices));
        pendingToken.current = null;
        setStep(null);
        onSuccess?.(data);
      } catch (err: unknown) {
        if (errorCode(err) === "GOOGLE_TOKEN_INVALID") {
          pendingToken.current = null;
          setStep({ ...current, expired: true });
          return;
        }
        setStep({ ...current, expired: false, outdated: isConsentOutdated(err) });
        setError(messageOf(err));
      } finally {
        setLoading(false);
      }
    },
    [onSuccess],
  );

  const confirm = useCallback(async () => {
    if (!step || !pendingToken.current) return;
    if (!step.choices.dataProcessing) {
      setError(CONSENT_REQUIRED_MESSAGE);
      return;
    }
    await finish(pendingToken.current, step);
  }, [finish, step]);

  const retryWithToken = useCallback(
    async (idToken: string) => {
      if (!step) return;
      const email = readGoogleTokenEmail(idToken);
      // Consent given for one account is never reused for another.
      if (!email || email !== step.email) {
        cancel();
        await signInWithGoogle(idToken);
        return;
      }
      pendingToken.current = idToken;
      await finish(idToken, step);
    },
    [cancel, finish, signInWithGoogle, step],
  );

  const setChoices = useCallback((choices: ConsentChoices) => {
    setStep((prev) => (prev ? { ...prev, choices } : prev));
    if (choices.dataProcessing) {
      setError((prev) => (prev === CONSENT_REQUIRED_MESSAGE ? "" : prev));
    }
  }, []);

  const consentFlow: GoogleConsentFlow = {
    step,
    loading,
    error,
    setChoices,
    confirm,
    retryWithToken,
    cancel,
    setError,
  };

  return { signInWithGoogle, loading, error, setError, consentFlow };
}
