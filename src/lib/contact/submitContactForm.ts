import { apiFetch } from "@/lib/api";
import type { ConsentPayload } from "@/lib/privacy";

export type SubmitContactFormPayload = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  /** Stable id used for routing; `subject` stays as the readable label. */
  subjectId?: string;
  message: string;
  consent?: ConsentPayload;
};

export type SubmitContactFormResponse = {
  ok: boolean;
};

export async function submitContactForm(
  payload: SubmitContactFormPayload,
): Promise<SubmitContactFormResponse> {
  return apiFetch<SubmitContactFormResponse>("/api/contact", {
    method: "POST",
    body: payload,
  });
}
