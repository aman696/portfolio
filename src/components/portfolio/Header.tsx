import { Github, Mail, Phone, BookOpen, MapPin } from "lucide-react";

const NAV = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#skills", label: "skills" },
  { href: "#blog", label: "blog" },
  { href: "#contact", label: "contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 text-foreground hover:text-accent transition-colors">
          <span className="comment">~/</span>
          <span className="font-semibold tracking-tight">aman_chaturvedi</span>
        </a>
        <nav className="hidden md:flex items-center gap-5 text-[0.78rem]">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <span className="comment">{String(i + 1).padStart(2, "0")}.</span> {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a aria-label="GitHub" href="https://github.com/aman696" target="_blank" rel="noreferrer noopener" className="hover:text-accent transition-colors">
            <Github size={16} />
          </a>
          <a aria-label="Blog" href="https://aidetector.hashnode.dev" target="_blank" rel="noreferrer noopener" className="hover:text-accent transition-colors">
            <BookOpen size={16} />
          </a>
          <a aria-label="Email" href="mailto:caman1744@gmail.com" className="hover:text-accent transition-colors">
            <Mail size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-20">
        <div className="comment text-xs mb-3">// /home/aman/index.md</div>
        <h1 className="font-mono text-2xl sm:text-4xl font-semibold tracking-tight text-foreground leading-tight">
          Aman Chaturvedi<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-foreground/90 leading-relaxed">
          I build systems software. Currently writing a browser engine in Rust from scratch
          and a rule-based AI image detector that deliberately avoids deep learning.
          I prefer reading source over reading marketing pages.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><MapPin size={12} /> Kalyan, Maharashtra</span>
          <span className="comment">·</span>
          <a href="mailto:caman1744@gmail.com" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors">
            <Mail size={12} /> caman1744@gmail.com
          </a>
          <span className="comment">·</span>
          <a href="tel:+919869836003" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors">
            <Phone size={12} /> +91 98698 36003
          </a>
        </div>
        <div className="mt-6 text-xs">
          <span className="comment">$</span>{" "}
          <span className="text-foreground">whoami</span>{" "}
          <span className="comment">&amp;&amp;</span>{" "}
          <span className="text-foreground">cat README.md</span>
          <span className="caret" />
        </div>
      </div>
    </section>
  );
}
