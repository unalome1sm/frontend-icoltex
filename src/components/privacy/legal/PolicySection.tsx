import type { ReactNode } from "react";

export function PolicySection({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3 pt-2">
      <h2 className="font-medium text-slate-900">{title}</h2>
      {children}
    </section>
  );
}
