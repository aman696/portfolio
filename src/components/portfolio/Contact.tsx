import { Mail, Phone, Github, BookOpen } from "lucide-react";

const LINKS = [
  { icon: Mail, label: "caman1744@gmail.com", href: "mailto:caman1744@gmail.com" },
  { icon: Phone, label: "+91 98698 36003", href: "tel:+919869836003" },
  { icon: Github, label: "github.com/aman696", href: "https://github.com/aman696" },
  { icon: BookOpen, label: "aidetector.hashnode.dev", href: "https://aidetector.hashnode.dev" },
];

export function Contact() {
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_auto] items-start">
      <div className="space-y-3 max-w-lg font-sans text-[15px] text-foreground/85 leading-relaxed">
        <p>
          Best way to reach me is email. I read everything, reply to most things within a day or two.
        </p>
        <p>
          Open to systems work, browser/runtime work, applied signal processing, or anything
          where the problem is genuinely hard and the solution isn't "add another model."
        </p>
      </div>
      <ul className="panel divide-y divide-border min-w-[260px]">
        {LINKS.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
              className="flex items-center gap-3 px-4 py-3 text-[13.5px] hover:bg-muted/40 transition-colors"
            >
              <l.icon size={14} className="text-accent shrink-0" />
              <span className="text-foreground">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 flex items-center justify-between text-xs text-muted-foreground flex-wrap gap-2">
        <div className="comment">// built in 2025 · plain react · no analytics</div>
        <div>
          <a href="#top" className="hover:text-accent transition-colors">↑ back to top</a>
        </div>
      </div>
    </footer>
  );
}
