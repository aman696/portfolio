import { Github, Mail, BookOpen } from "lucide-react";

const NAV = [
  { href: "#about", label: "About", num: "01" },
  { href: "#experience", label: "Experience", num: "02" },
  { href: "#projects", label: "Work", num: "03" },
  { href: "#skills", label: "Stack", num: "04" },
  { href: "#blog", label: "Writing", num: "05" },
  { href: "#contact", label: "Contact", num: "06" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <a href="#top" className="group flex items-baseline gap-2 font-mono text-sm">
          <span className="inline-block h-2 w-2 rounded-full bg-accent-rust" />
          <span className="font-semibold tracking-tight text-foreground">aman.chaturvedi</span>
          <span className="hidden text-muted-foreground sm:inline">— engineer</span>
        </a>
        <nav className="hidden items-center gap-1 font-mono text-xs md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <span className="text-accent-rust">{n.num}</span>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a
            aria-label="GitHub"
            href="https://github.com/aman696"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-accent-rust"
          >
            <Github size={16} />
          </a>
          <a
            aria-label="Hashnode"
            href="https://hashnode.com/@PrivacyAman"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-accent-rust"
          >
            <BookOpen size={16} />
          </a>
          <a
            aria-label="Email"
            href="mailto:caman1744@gmail.com"
            className="transition-colors hover:text-accent-rust"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          <span className="h-px w-10 bg-foreground" />
          <span>Folio №&nbsp;01 — 2026</span>
          <span className="caret text-accent-rust">▍</span>
        </div>

        <h1 className="mt-10 font-serif text-[clamp(2.6rem,8.5vw,7rem)] font-medium leading-[0.95] tracking-[-0.03em] text-balance">
          I build software that
          <br />
          <em className="font-serif italic text-accent-rust">notices</em> what
          others <span className="marker-rust">ignore.</span>
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:col-span-7">
            I'm <span className="text-foreground">Aman Chaturvedi</span> — an engineer
            working at the seams of signal processing, systems programming, and
            privacy. Right now I'm writing a browser engine in Rust from scratch and
            a rule-based AI image detector that deliberately avoids deep learning.
            I'd rather read source than read marketing pages.
          </p>
          <div className="space-y-3 font-mono text-xs md:col-span-4 md:col-start-9">
            <Stat k="Based" v="Kalyan, IN" />
            <Stat k="Now" v="Open to roles" />
            <Stat k="Stack" v="Rust · Python · Kotlin" />
            <Stat k="Writing" v="aidetector.hashnode.dev" />
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-3 font-mono text-sm">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-sm bg-foreground px-5 py-3 text-background transition-transform hover:-translate-y-0.5"
          >
            See selected work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#blog"
            className="inline-flex items-center gap-2 rounded-sm border border-foreground px-5 py-3 transition-colors hover:bg-foreground hover:text-background"
          >
            Read the field notes
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-24 hidden font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:block">
        <div>lat 19.2433°</div>
        <div>lng 73.1305°</div>
      </div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-2">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-foreground">{v}</span>
    </div>
  );
}
