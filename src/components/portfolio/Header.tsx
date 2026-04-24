import { Github, Mail, BookOpen } from "lucide-react";

const NAV = [
  { href: "#about",    label: "about",    num: "01" },
  { href: "#work",     label: "work",     num: "02" },
  { href: "#projects", label: "projects", num: "03" },
  { href: "#stack",    label: "stack",    num: "04" },
  { href: "#writing",  label: "writing",  num: "05" },
  { href: "#contact",  label: "contact",  num: "06" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-12 items-center gap-x-6 px-4 py-3 sm:px-6">
        <a
          href="#index"
          className="col-span-6 flex items-baseline gap-2 font-mono text-[12px] md:col-span-3"
        >
          <span className="dot dot-ok" aria-hidden />
          <span className="font-semibold tracking-tight text-foreground">
            aman.chaturvedi
          </span>
          <span className="hidden text-muted-foreground sm:inline">/ engineer</span>
        </a>

        <nav className="col-span-6 hidden justify-center font-mono text-[11px] md:col-span-6 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group flex items-baseline gap-1.5 px-3 py-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="text-oxide tabular">{n.num}</span>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>

        <div className="col-span-6 flex items-center justify-end gap-3 text-muted-foreground md:col-span-3">
          <a
            aria-label="GitHub"
            href="https://github.com/aman696"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-oxide"
          >
            <Github size={15} />
          </a>
          <a
            aria-label="Hashnode"
            href="https://hashnode.com/@PrivacyAman"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-oxide"
          >
            <BookOpen size={15} />
          </a>
          <a
            aria-label="Email"
            href="mailto:caman1744@gmail.com"
            className="transition-colors hover:text-oxide"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}

/**
 * Hero: a /index.spec block. No headline poetry. Pure metadata sheet
 * with a one-paragraph mission statement.
 */
export function Hero() {
  return (
    <section id="index" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-x-6 px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12">
        {/* left: identity + headline */}
        <div className="col-span-12 md:col-span-8">
          <div className="flex items-baseline gap-2 font-mono text-[12px]">
            <span className="dot dot-ok" aria-hidden />
            <span className="font-semibold tracking-tight text-foreground">
              aman.chaturvedi
            </span>
            <span className="text-muted-foreground">/ engineer</span>
            <span className="ml-3 text-muted-foreground">/index.spec</span>
            <span className="caret text-oxide">▍</span>
          </div>

          <h1 className="mt-5 max-w-3xl text-balance text-[clamp(1.7rem,3.6vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground">
            Aman Chaturvedi — building privacy-first software in Rust and
            classical signal processing in Python.
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 font-mono text-[11px] tabular text-muted-foreground">
            <a href="#projects" className="btn btn-solid">
              <span>open projects</span>
              <span aria-hidden>→</span>
            </a>
            <a href="#contact" className="btn">
              contact
            </a>
            <a
              href="https://github.com/aman696"
              target="_blank"
              rel="noreferrer noopener"
              className="btn"
            >
              <Github size={13} aria-hidden />
              <span>github.com/aman696</span>
            </a>
            <a
              href="https://hashnode.com/@PrivacyAman"
              target="_blank"
              rel="noreferrer noopener"
              className="btn"
            >
              <BookOpen size={13} aria-hidden />
              <span>@PrivacyAman</span>
            </a>
            <a href="mailto:caman1744@gmail.com" className="btn">
              <Mail size={13} aria-hidden />
              <span>caman1744@gmail.com</span>
            </a>
          </div>
        </div>

        {/* right rail: spec sheet */}
        <aside className="col-span-12 mt-6 md:col-span-4 md:mt-0">
          <dl className="space-y-1.5 border-l border-border pl-4 font-mono text-[11px] tabular leading-relaxed">
            <Spec k="based"  v="Kalyan, IN · IST" />
            <Spec k="degree" v="B.Tech CS, 2025" />
            <Spec k="focus"  v="rust / dsp / privacy" />
            <Spec k="status" v={<span className="text-oxide">open to roles</span>} />
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Spec({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="text-right text-foreground">{v}</dd>
    </div>
  );
}
