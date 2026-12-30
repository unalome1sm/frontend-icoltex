import type { ReactNode } from "react";
import Link from "next/link";
import { PRIVACY_CONTACT_HREF, PRIVACY_CONTROLLER } from "@/lib/privacy";

const linkClass = "font-medium text-red-600 underline underline-offset-2 hover:text-red-700";

/** Without `href`, links to the privacy contact email. */
export function PolicyLink({ href, children }: { href?: string; children?: ReactNode }) {
  if (!href) {
    return (
      <a href={PRIVACY_CONTACT_HREF} className={`${linkClass} [overflow-wrap:anywhere]`}>
        {children ?? PRIVACY_CONTROLLER.email}
      </a>
    );
  }
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}
