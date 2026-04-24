import type { ReactNode } from "react";

/**
 * Section: §-numbered slab with a permanent left rail (line-number/ID column)
 * and an optional right rail for side notes (timestamps, refs).
 */
export function Section({
  id,
  num,
  slug,
  title,
  side,
  children,
}: {
  id: string;
  num: string;       // e.g. "03"
  slug: string;      // e.g. "projects"
  title: string;
  side?: ReactNode;  // right-rail meta
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-x-6 px-4 sm:px-6">
        {/* left rail: § id */}
        <aside className="col-span-12 pt-10 md:col-span-2 md:pt-16">
          <div className="font-mono text-[11px] tabular text-muted-foreground">
            § {num} / {slug}
          </div>
        </aside>

        {/* main column */}
        <div className="col-span-12 py-10 md:col-span-7 md:py-16">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <div className="mt-8">{children}</div>
        </div>

        {/* right rail: side notes */}
        <aside className="col-span-12 pb-10 md:col-span-3 md:pb-0 md:pt-16">
          {side ? (
            <div className="md:sticky md:top-24 space-y-2 border-l border-border pl-4 font-mono text-[11px] tabular leading-relaxed text-muted-foreground">
              {side}
            </div>
          ) : null}
        </aside>
      </div>
    </section>
  );
}

/** Side-note line item used in the right rail. */
export function Note({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-right text-foreground">{v}</span>
    </div>
  );
}
