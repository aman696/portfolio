import type { ReactNode } from "react";

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-b border-border scroll-mt-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
        <div className="mb-8 flex items-baseline gap-3">
          <span className="comment text-sm">{index}</span>
          <h2 className="section-title">## {title}</h2>
          <div className="hidden sm:block flex-1 border-b border-border/70 translate-y-[-4px]" />
        </div>
        {children}
      </div>
    </section>
  );
}
