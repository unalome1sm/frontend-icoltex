"use client";

import { useCallback, useState } from "react";
import {
  buildConsentPayload,
  EMPTY_CONSENT,
  isConsentError,
  isConsentOutdated,
  type ConsentChoices,
} from "@/lib/privacy";

export const REGISTRATION_PURPOSE = "crear y administrar mi cuenta";
export const REGISTRATION_MARKETING_HINT =
  "Opcional. Recibes tu descuento de bienvenida aunque no lo marques.";

/** Consent choices kept across the steps of email registration. */
export function useRegistrationConsent() {
  const [choices, setChoices] = useState<ConsentChoices>(EMPTY_CONSENT);
  const [outdated, setOutdated] = useState(false);

  const reset = useCallback(() => {
    setChoices(EMPTY_CONSENT);
    setOutdated(false);
  }, []);

  /** Returns true when the server rejected the consent and it must be given again. */
  const handleError = useCallback((error: unknown) => {
    const stale = isConsentOutdated(error);
    setOutdated(stale);
    if (!isConsentError(error)) return false;
    setChoices(EMPTY_CONSENT);
    return true;
  }, []);

  return {
    choices,
    setChoices,
    outdated,
    reset,
    handleError,
    payload: buildConsentPayload(choices),
  };
}
