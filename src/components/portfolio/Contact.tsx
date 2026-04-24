import { Mail, Phone, Github, BookOpen, ArrowUpRight } from "lucide-react";
import { Note } from "./Section";

const LINKS = [
  { icon: Mail,     label: "caman1744@gmail.com",      href: "mailto:caman1744@gmail.com" },
  { icon: Phone,    label: "+91 98698 36003",          href: "tel:+919869836003" },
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
  return (
    <>
      <Note k="reply"   v="≤ 48 h, usually" />
      <Note k="prefers" v="async · email" />
      <Note k="tz"      v="IST · UTC+5:30" />
      <div className="my-2 rule-h" />
      <Note k="not"     v="recruiters w/ no JD" />
    </>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-x-6 px-4 py-10 sm:px-6">
        <div className="col-span-12 md:col-span-2">
          <div className="font-mono text-[11px] tabular text-muted-foreground">§ EOF</div>
        </div>
        <div className="col-span-12 grid grid-cols-1 gap-6 font-mono text-[11px] tabular text-muted-foreground sm:grid-cols-3 md:col-span-10">
          <div>
            <div className="text-foreground">© 2026 Aman Chaturvedi</div>
            <div className="mt-1">Kalyan, IN · IST (UTC+5:30)</div>
          </div>
          <div>
            <div className="mb-2 text-foreground">elsewhere</div>
            <a href="https://github.com/aman696" target="_blank" rel="noreferrer noopener" className="link block">github.com/aman696</a>
            <a href="https://hashnode.com/@PrivacyAman" target="_blank" rel="noreferrer noopener" className="link block">hashnode/@PrivacyAman</a>
            <a href="mailto:caman1744@gmail.com" className="link block">caman1744@gmail.com</a>
          </div>
          <div>
            <div className="mb-2 text-foreground">colophon</div>
            <div>Inter Tight + JetBrains Mono.</div>
            <div>React + TanStack Start.</div>
            <div>Hand-built. No analytics.</div>
            <div className="mt-2">
              <a href="#index" className="link">↑ back to index</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
