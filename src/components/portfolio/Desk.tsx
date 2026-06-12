import { useEffect, useRef, useState, type ReactNode } from "react";
import { About } from "./About";
import { Experience } from "./Experience";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
import { Blog } from "./Blog";
import { Contact } from "./Contact";

/**
 * Desk — "reading desk" layout.
 *
 * Left = index of entries (TOC). Right = active entry's content.
 * URL hash drives state so deep-links and back/forward work.
 * Mobile degrades to an accordion.
 */

type EntryId = "about" | "work" | "projects" | "stack" | "writing" | "contact";

type Entry = {
  id: EntryId;
  num: string;
  title: string;
  heading: string;
  meta: string;
  body: ReactNode;
};

const ENTRIES: Entry[] = [
  {
    id: "about",
    num: "01",
    title: "about",
    heading: "A short field guide.",
    meta: "field guide · 4 paragraphs",
    body: <About />,
  },
  {
    id: "work",
    num: "02",
    title: "work",
    heading: "Where I've been useful.",
    meta: "2 roles · 2024 – 2025",
    body: <Experience />,
  },
  {
    id: "projects",
    num: "03",
    title: "projects",
    heading: "Two main systems. One smaller tool.",
    meta: "Ferrum · AI-Det · Bastion",
    body: <Projects />,
  },
  {
    id: "stack",
    num: "04",
    title: "stack",
    heading: "The tools I actually reach for.",
    meta: "8 groups · rust · python",
    body: <Skills />,
  },
  {
    id: "writing",
    num: "05",
    title: "writing",
    heading: "Build journals, not announcements.",
    meta: "3 posts · hashnode",
    body: <Blog />,
  },
  {
    id: "contact",
    num: "06",
    title: "contact",
    heading: "Send a real message.",
    meta: "email · github",
    body: <Contact />,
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
  const [mobileOpen, setMobileOpen] = useState<EntryId | null>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initial = readHash();
    setActive(initial);
    setMobileOpen(initial);
    const onHash = () => {
      const h = readHash();
      setActive(h);
      setMobileOpen(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Keyboard: 1-6 to jump.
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
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const select = (id: EntryId) => {
    if (id === active) return;
    history.replaceState(null, "", `#${id}`);
    setActive(id);
    // Scroll pane to top on section change
    if (paneRef.current) {
      paneRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const toggleMobile = (id: EntryId) => {
    if (mobileOpen === id) {
      setMobileOpen(null);
    } else {
      setMobileOpen(id);
      history.replaceState(null, "", `#${id}`);
      setActive(id);
    }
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
        {/* DESKTOP */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-x-6">
          <aside className="col-span-3 py-6 lg:col-span-3">
            <div className="flex items-baseline justify-between font-mono text-[11px] tabular text-muted-foreground">
              <span>index</span>
              <span className="text-oxide">{String(idx + 1).padStart(2, "0")} / {String(ENTRIES.length).padStart(2, "0")}</span>
            </div>

            <ol
              className="mt-3 divide-y divide-border border-y border-border"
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
                      id={`tab-${e.id}`}
                      aria-selected={isActive}
                      aria-controls="desk-pane"
                      onClick={() => select(e.id)}
                      className={[
                        "group block w-full px-1 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-oxide focus-visible:outline-offset-[-2px]",
                        isActive ? "bg-muted/40" : "hover:bg-muted/30",
                      ].join(" ")}
                    >
                      <div className="flex items-baseline gap-2 font-mono text-[11px] tabular">
                        <span className={isActive ? "text-oxide" : "text-muted-foreground"}>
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
                      <div className="mt-0.5 pl-6 font-mono text-[10px] tabular text-muted-foreground">
                        {e.meta}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-3 font-mono text-[10px] tabular text-muted-foreground">
              <kbd className="kbd">1</kbd>–<kbd className="kbd">6</kbd> jump to section
            </div>
          </aside>

          <div
            id="desk-pane"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="col-span-9 border-l border-border"
          >
            <div
              ref={paneRef}
              className="desk-pane-scroll px-5 py-6 lg:px-7"
              style={{ maxHeight: "calc(100vh - 52px)", overflowY: "auto" }}
            >
              <header className="border-b border-border pb-4">
                <div className="font-mono text-[11px] tabular text-muted-foreground">
                  {current.num} / {current.title}{" "}
                  <span className="text-oxide">·</span>{" "}
                  <span>
                    entry {idx + 1} of {ENTRIES.length}
                  </span>
                </div>
                <h2 className="mt-1.5 text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {current.heading}
                </h2>
              </header>

              <div className="desk-entry-animate mt-5" key={active}>
                {current.body}
              </div>

              <nav className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-4 font-mono text-[12px] tabular">
                <button
                  type="button"
                  onClick={() =>
                    select(ENTRIES[(idx - 1 + ENTRIES.length) % ENTRIES.length].id)
                  }
                  className="link inline-flex items-center gap-2 text-foreground focus-visible:outline-2 focus-visible:outline-oxide"
                >
                  <span aria-hidden>←</span>
                  <span>
                    {ENTRIES[(idx - 1 + ENTRIES.length) % ENTRIES.length].num}{" "}
                    {ENTRIES[(idx - 1 + ENTRIES.length) % ENTRIES.length].title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => select(ENTRIES[(idx + 1) % ENTRIES.length].id)}
                  className="link inline-flex items-center gap-2 text-foreground focus-visible:outline-2 focus-visible:outline-oxide"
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

        {/* MOBILE */}
        <div className="md:hidden">
          <div className="py-4 font-mono text-[11px] tabular text-muted-foreground">
            desk / index
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {ENTRIES.map((e) => {
              const isOpen = mobileOpen === e.id;
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleMobile(e.id)}
                    className="flex w-full items-baseline gap-3 px-1 py-3 text-left focus-visible:outline-2 focus-visible:outline-oxide"
                  >
                    <span className="font-mono text-[11px] tabular text-oxide">
                      {e.num}
                    </span>
                    <span className="font-mono text-[12px] tabular text-foreground">
                      {e.title}
                    </span>
                    <span className="ml-auto font-mono text-[10.5px] tabular text-muted-foreground">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="desk-entry-animate px-1 pb-6">
                      <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground">
                        {e.heading}
                      </h2>
                      <div className="mt-4">{e.body}</div>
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
