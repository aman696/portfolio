import { Mail, Github, BookOpen, ArrowUpRight } from "lucide-react";

const LINKS = [
  { icon: Mail,     label: "caman1744@gmail.com",      href: "mailto:caman1744@gmail.com" },
  { icon: Github,   label: "github.com/aman696",       href: "https://github.com/aman696" },
  { icon: BookOpen, label: "hashnode/@PrivacyAman",    href: "https://hashnode.com/@PrivacyAman" },
];

export function Contact() {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <div className="col-span-12 md:col-span-7">
        <p className="text-pretty text-lg leading-relaxed text-foreground/85">
          The best way to reach me is email. I read everything and reply to most
          things within a day or two.
        </p>
        <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
          Open to systems work, browser / runtime work, applied signal
          processing, security tooling, or anything where the problem is
          genuinely hard and the solution isn't <span className="text-foreground">"add another model."</span>{" "}
          Especially interested in: Rust crate work, sandboxing / capability
          systems, image / video forensics, on-device ML.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="mailto:caman1744@gmail.com" className="btn btn-solid">
            <Mail size={13} aria-hidden />
            <span>compose email</span>
            <ArrowUpRight size={13} aria-hidden />
          </a>
          <a
            href="https://github.com/aman696"
            target="_blank"
            rel="noreferrer noopener"
            className="btn"
          >
            <Github size={13} aria-hidden />
            <span>open github</span>
          </a>
        </div>
      </div>

      <div className="col-span-12 md:col-span-5">
        <div className="label mb-2">/contact.spec</div>
        <ul className="divide-y divide-border rounded-sm border border-border bg-card">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                className="flex items-center gap-3 px-4 py-3 font-mono text-[13px] tabular transition-colors hover:bg-muted/60"
              >
                <l.icon size={13} className="shrink-0 text-oxide" aria-hidden />
                <span className="text-foreground">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ContactSide() {
  return null;
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 font-mono text-[11px] tabular text-muted-foreground sm:px-6">
        <div className="text-foreground">© 2026 Aman Chaturvedi</div>
        <div>Mumbai, IN · IST (UTC+5:30)</div>
        <a href="#index" className="link">↑ back to index</a>
      </div>
    </footer>
  );
}
