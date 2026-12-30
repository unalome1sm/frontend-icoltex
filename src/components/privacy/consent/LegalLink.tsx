import type { ReactNode } from "react";

/** Opens legal texts in a new tab so the form in progress is kept. */
export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-slate-900 underline underline-offset-2 hover:text-red-600"
    >
      {children}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  );
}
