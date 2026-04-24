import { useEffect, useState, type ReactNode } from "react";
import { About, AboutSide } from "./About";
import { Experience, ExperienceSide } from "./Experience";
import { Projects, ProjectsSide } from "./Projects";
import { Skills, SkillsSide } from "./Skills";
import { Blog, BlogSide } from "./Blog";
import { Contact, ContactSide } from "./Contact";

/**
 * Desk — "reading desk" layout.
 *
 * Replaces six stacked sections with a single panel:
 *   left  = index of entries (TOC) — always visible, click to switch
 *   right = the active entry's content, scrolls internally if it overflows
 *
 * The whole thing fits in one viewport on desktop; the URL hash drives state
 * so deep-links and browser back/forward still work. On mobile it degrades to
 * an accordion (one entry expanded at a time, no big page scroll).
 */

type EntryId = "about" | "work" | "projects" | "stack" | "writing" | "contact";

type Entry = {
  id: EntryId;
  num: string;          // "01"
  title: string;        // "about"
  heading: string;      // big section title
  meta: string;         // tiny one-liner shown under the index entry
  body: ReactNode;
  side: ReactNode;
};

const ENTRIES: Entry[] = [
  {
    id: "about",
    num: "01",
    title: "about",
    heading: "A short field guide.",
    meta: "field guide · 4 paragraphs",
    body: <About />,
    side: <AboutSide />,
  },
  {
    id: "work",
    num: "02",
    title: "work",
    heading: "Where I've been useful.",
    meta: "2 roles · 2024 – 2025",
    body: <Experience />,
    side: <ExperienceSide />,
  },
  {
    id: "projects",
    num: "03",
    title: "projects",
    heading: "Two main systems. One smaller tool.",
    meta: "Ferrum · AI-Det · Bastion",
    body: <Projects />,
    side: <ProjectsSide />,
  },
  {
    id: "stack",
    num: "04",
    title: "stack",
    heading: "The tools I actually reach for.",
    meta: "8 groups · rust · python",
    body: <Skills />,
    side: <SkillsSide />,
  },
  {
    id: "writing",
    num: "05",
    title: "writing",
    heading: "Build journals, not announcements.",
    meta: "3 posts · hashnode",
    body: <Blog />,
    side: <BlogSide />,
  },
  {
    id: "contact",
    num: "06",
    title: "contact",
    heading: "Send a real message.",
    meta: "email · github · phone",
    body: <Contact />,
    side: <ContactSide />,
  },
];

const VALID_IDS = new Set(ENTRIES.map((e) => e.id));

function readHash(): EntryId {
  if (typeof window === "undefined") return "about";
  const h = window.location.hash.replace("#", "") as EntryId;
  return VALID_IDS.has(h) ? h : "about";
}

export function Desk() {
  const [active, setActive] = useState<EntryId>("about");

  // Sync from URL hash (initial load + back/forward + header link clicks).
  useEffect(() => {
    setActive(readHash());
    const onHash = () => setActive(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Keyboard: 1-6 to jump, j/k to cycle. Skip when typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= ENTRIES.length) {
        e.preventDefault();
        select(ENTRIES[n - 1].id);
        return;
      }
      if (e.key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        const i = ENTRIES.findIndex((x) => x.id === active);
        select(ENTRIES[(i + 1) % ENTRIES.length].id);
      } else if (e.key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        const i = ENTRIES.findIndex((x) => x.id === active);
        select(ENTRIES[(i - 1 + ENTRIES.length) % ENTRIES.length].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const select = (id: EntryId) => {
    if (id === active) return;
    // Update hash without forcing a scroll jump.
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  const current = ENTRIES.find((e) => e.id === active) ?? ENTRIES[0];
  const idx = ENTRIES.findIndex((e) => e.id === active);

  return (
    <section
      id="desk"
      aria-label="portfolio reading desk"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* DESKTOP: two-pane single-viewport layout.
            We size to fit below the (sticky) header so the user
            can read everything without scrolling the page. */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-x-6">
          {/* LEFT: § id rail + index */}
          <aside className="col-span-3 py-8 lg:col-span-3">
            <div className="flex items-baseline justify-between font-mono text-[11px] tabular text-muted-foreground">
              <span>§ index</span>
              <span className="text-oxide">{String(idx + 1).padStart(2, "0")} / {String(ENTRIES.length).padStart(2, "0")}</span>
            </div>

            <ol
              className="mt-4 divide-y divide-border border-y border-border"
              role="tablist"
              aria-label="Sections"
            >
              {ENTRIES.map((e) => {
                const isActive = e.id === active;
                return (
                  <li key={e.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="desk-pane"
                      onClick={() => select(e.id)}
                      className={[
                        "group block w-full px-1 py-2.5 text-left transition-colors",
                        isActive ? "bg-muted/40" : "hover:bg-muted/30",
                      ].join(" ")}
                    >
                      <div className="flex items-baseline gap-2 font-mono text-[11px] tabular">
                        <span
                          className={isActive ? "text-oxide" : "text-muted-foreground"}
                        >
                          {e.num}
                        </span>
                        <span
                          className={
                            isActive
                              ? "text-foreground font-medium"
                              : "text-foreground/80 group-hover:text-foreground"
                          }
                        >
                          {e.title}
                        </span>
                        {isActive ? (
                          <span className="ml-auto text-oxide" aria-hidden>
                            ▍
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-0.5 pl-6 font-mono text-[10.5px] tabular text-muted-foreground">
                        {e.meta}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* keyboard hint */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] tabular text-muted-foreground">
              <span><kbd className="kbd">1</kbd>–<kbd className="kbd">6</kbd> jump</span>
              <span><kbd className="kbd">j</kbd>/<kbd className="kbd">k</kbd> next</span>
            </div>
          </aside>

          {/* RIGHT: reading pane.
              Internal scroll so the page itself doesn't grow.
              Height = viewport minus the sticky header (~57px) and a small breathing margin. */}
          <div
            id="desk-pane"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="col-span-9 border-l border-border"
          >
            <div
              key={active}
              className="desk-pane-scroll px-6 py-10 lg:px-8"
              style={{ maxHeight: "calc(100vh - 64px)", overflowY: "auto" }}
            >
              {/* pane header */}
              <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-5">
                <div>
                  <div className="font-mono text-[11px] tabular text-muted-foreground">
                    § {current.num} / {current.title}{" "}
                    <span className="text-oxide">·</span>{" "}
                    <span>
                      entry {idx + 1} of {ENTRIES.length}
                    </span>
                  </div>
                  <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {current.heading}
                  </h2>
                </div>

                {/* inline side notes — collapsed into a compact strip */}
                <div className="hidden font-mono text-[11px] tabular text-muted-foreground lg:flex lg:max-w-[260px] lg:flex-col lg:gap-1 lg:border-l lg:border-border lg:pl-4">
                  {current.side}
                </div>
              </header>

              <div className="mt-7">{current.body}</div>

              {/* pane footer: prev / next inside the panel */}
              <nav className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-5 font-mono text-[12px] tabular">
                <button
                  type="button"
                  onClick={() =>
                    select(
                      ENTRIES[(idx - 1 + ENTRIES.length) % ENTRIES.length].id,
                    )
                  }
                  className="link inline-flex items-center gap-2 text-foreground"
                >
                  <span aria-hidden>←</span>
                  <span>
                    {ENTRIES[(idx - 1 + ENTRIES.length) % ENTRIES.length].num}{" "}
                    {ENTRIES[(idx - 1 + ENTRIES.length) % ENTRIES.length].title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    select(ENTRIES[(idx + 1) % ENTRIES.length].id)
                  }
                  className="link inline-flex items-center gap-2 text-foreground"
                >
                  <span>
                    {ENTRIES[(idx + 1) % ENTRIES.length].num}{" "}
                    {ENTRIES[(idx + 1) % ENTRIES.length].title}
                  </span>
                  <span aria-hidden>→</span>
                </button>
              </nav>
            </div>
          </div>
        </div>

        {/* MOBILE: accordion. One entry expanded at a time. */}
        <div className="md:hidden">
          <div className="py-6 font-mono text-[11px] tabular text-muted-foreground">
            § desk / index
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {ENTRIES.map((e) => {
              const isActive = e.id === active;
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => select(isActive ? active : e.id)}
                    className="flex w-full items-baseline gap-3 px-1 py-4 text-left"
                  >
                    <span className="font-mono text-[11px] tabular text-oxide">
                      {e.num}
                    </span>
                    <span className="font-mono text-[12px] tabular text-foreground">
                      {e.title}
                    </span>
                    <span className="ml-auto font-mono text-[10.5px] tabular text-muted-foreground">
                      {isActive ? "−" : "+"}
                    </span>
                  </button>
                  {isActive ? (
                    <div className="px-1 pb-8">
                      <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
                        {e.heading}
                      </h2>
                      <div className="mt-5">{e.body}</div>
                      <div className="mt-6 space-y-1 border-t border-border pt-4 font-mono text-[11px] tabular text-muted-foreground">
                        {e.side}
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
