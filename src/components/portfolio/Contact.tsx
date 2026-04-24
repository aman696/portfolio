import { Mail, Phone, Github, BookOpen, ArrowUpRight } from "lucide-react";

const LINKS = [
  { icon: Mail, label: "caman1744@gmail.com", href: "mailto:caman1744@gmail.com" },
  { icon: Phone, label: "+91 98698 36003", href: "tel:+919869836003" },
  { icon: Github, label: "github.com/aman696", href: "https://github.com/aman696" },
  { icon: BookOpen, label: "hashnode/@PrivacyAman", href: "https://hashnode.com/@PrivacyAman" },
];

export function Contact() {
  return (
    <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
      <div className="md:col-span-7">
        <h3 className="font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
          Have a problem worth{" "}
          <em className="italic text-accent-rust">looking at?</em>
        </h3>
        <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
          Best way to reach me is email — I read everything and reply to most things
          within a day or two. Open to systems work, browser/runtime work, applied
          signal processing, or anything where the problem is genuinely hard and the
          solution isn't <em className="font-serif italic">"add another model."</em>
        </p>
      </div>
      <div className="md:col-span-5">
        <a
          href="mailto:caman1744@gmail.com"
          className="group block rounded-sm border border-foreground p-6 font-mono text-sm transition-colors hover:bg-foreground hover:text-background"
        >
          <div className="text-[10px] uppercase tracking-widest opacity-70">Write to</div>
          <div className="mt-2 text-base">caman1744@gmail.com</div>
          <div className="mt-6 inline-flex items-center gap-2 text-accent-rust group-hover:text-background">
            Compose <ArrowUpRight size={14} />
          </div>
        </a>
        <ul className="mt-4 divide-y divide-border rounded-sm border border-border bg-card">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                className="flex items-center gap-3 px-4 py-3 font-mono text-[13px] transition-colors hover:bg-secondary"
              >
                <l.icon size={14} className="shrink-0 text-accent-rust" />
                <span className="text-foreground">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-8 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-8 font-mono text-xs text-muted-foreground sm:grid-cols-3">
          <div>
            <div className="text-foreground">© {new Date().getFullYear()} Aman Chaturvedi</div>
            <div className="mt-1">Kalyan, India · IST (UTC+5:30)</div>
          </div>
          <div>
            <div className="mb-2 uppercase tracking-widest">Elsewhere</div>
            <a href="https://github.com/aman696" target="_blank" rel="noreferrer noopener" className="block underline-wave">github.com/aman696</a>
            <a href="https://hashnode.com/@PrivacyAman" target="_blank" rel="noreferrer noopener" className="block underline-wave">hashnode/@PrivacyAman</a>
            <a href="mailto:caman1744@gmail.com" className="block underline-wave">caman1744@gmail.com</a>
          </div>
          <div>
            <div className="mb-2 uppercase tracking-widest">Colophon</div>
            <div>Set in Fraunces &amp; JetBrains Mono.</div>
            <div>Hand-built with React + TanStack Start.</div>
            <div className="mt-2">
              <a href="#top" className="underline-wave">↑ back to top</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
