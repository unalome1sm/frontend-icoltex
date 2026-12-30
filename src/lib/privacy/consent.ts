import { PRIVACY_POLICY_VERSION, PURCHASE_TERMS_VERSION } from "./config";

export type ConsentChoices = {
  dataProcessing: boolean;
  marketing: boolean;
};

export const EMPTY_CONSENT: ConsentChoices = { dataProcessing: false, marketing: false };

export type ConsentPayload = ConsentChoices & {
  policyVersion: string;
  purchaseTerms?: boolean;
  termsVersion?: string;
};

export const CONSENT_REQUIRED_MESSAGE =
  "Debes autorizar el tratamiento de tus datos personales para continuar.";

export function buildConsentPayload(
  choices: ConsentChoices,
  purchaseTerms?: boolean,
): ConsentPayload {
  return {
    dataProcessing: choices.dataProcessing,
    marketing: choices.marketing,
    policyVersion: PRIVACY_POLICY_VERSION,
    ...(purchaseTerms === undefined
      ? {}
      : { purchaseTerms, termsVersion: PURCHASE_TERMS_VERSION }),
  };
}

export function errorCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object" || !("code" in error)) return undefined;
  return typeof error.code === "string" ? error.code : undefined;
}

export function isConsentError(error: unknown): boolean {
  const code = errorCode(error);
  return code === "CONSENT_REQUIRED" || code === "CONSENT_VERSION_OUTDATED";
}

/** Only reloading the page brings the current texts. */
export function isConsentOutdated(error: unknown): boolean {
  return errorCode(error) === "CONSENT_VERSION_OUTDATED";
}

/** Backends released before this feature answer 404. */
export function isUnsupportedError(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && "status" in error && error.status === 404);
}
