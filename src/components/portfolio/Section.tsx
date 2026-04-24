import type { ReactNode } from "react";

export function Section({
  id,
  index,
  title,
  kicker,
  children,
}: {
  id: string;
  index: string;
  title: string;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="mb-10 grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              {index} — {kicker ?? "Section"}
            </div>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance md:text-5xl">
              {title}
            </h2>
          </div>
          <div className="hidden md:col-span-4 md:block">
            <div className="rule-h" />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
