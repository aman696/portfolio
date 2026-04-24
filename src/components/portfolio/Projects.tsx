import { Github, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

type FeatureProject = {
  name: string;
  language: string;
  status: string;
  repo: string;
  blog?: string;
  tagline: string;
  body: ReactNode;
  stack: string[];
};

const FEATURED: FeatureProject[] = [
  {
    name: "Ferrum",
    language: "Rust",
    status: "pre-alpha",
    repo: "https://github.com/aman696/browser",
    tagline: "A privacy-first browser engine, written from scratch.",
    stack: ["Rust 2024", "rustls", "hickory-resolver", "tokio", "bumpalo", "Boa"],
    body: (
      <>
        <p>
          Not a wrapper around Chromium or WebKit — an actual ground-up reimplementation. The
          privacy model isn't a feature toggle; it's baked into the architecture.
        </p>
        <ul className="space-y-1.5">
          <li className="flex gap-2"><span className="text-accent">›</span> Third-party cookies blocked at the network layer.</li>
          <li className="flex gap-2"><span className="text-accent">›</span> DNS-over-HTTPS by default. No system resolver.</li>
          <li className="flex gap-2"><span className="text-accent">›</span> Canvas fingerprinting returns noise.</li>
          <li className="flex gap-2"><span className="text-accent">›</span> No telemetry, no AI features, no auto-updates phoning home.</li>
          <li className="flex gap-2"><span className="text-accent">›</span> HTTPS enforced with hard-fail on downgrade — no warn-and-proceed.</li>
        </ul>
        <p>
          <span className="comment">// status:</span> URL parser and HTML tokenizer/parser+DOM
          complete. HTTP/HTTPS fetch in progress. CSS, layout, rendering not started.
          Multi-crate workspace — <span className="string">net, html, css, layout, render, js, security, browser</span>.
          Every network request routes through a single <span className="text-accent">NetworkContext</span> —
          there is no path for a crate to bypass privacy policy.
        </p>
        <p>
          <span className="comment">// js engine:</span> Boa — a pure-Rust ECMAScript VM.
          No V8, no SpiderMonkey; embedding a C++ JS engine would be a memory-safety regression.
          Bytecode VM, not JIT, deliberately. JIT spraying is a real browser attack class. The
          speed tradeoff is acknowledged and documented.
        </p>
      </>
    ),
  },
  {
    name: "AI Image Detector",
    language: "Python",
    status: "active",
    repo: "https://github.com/aman696/aidetector",
    blog: "https://aidetector.hashnode.dev",
    tagline: "Rule-based AI image detection — no deep learning backbone.",
    stack: ["Python", "scikit-learn", "FastAPI", "NumPy", "OpenCV", "SVM"],
    body: (
      <>
        <p>
          Built on published forensics research. The constraint was deliberate: test the ceiling
          of classical signal processing before reaching for neural nets.
        </p>
        <p>
          <span className="comment">// main model:</span> 79 features, 9 analyzers — FFT
          frequency spectrum (Durall 2020), RGB covariance eigenvalue ratios (Corvi 2023), EXIF
          forensics, sensor noise / PRNU, DCT block distribution, Error Level Analysis, edge
          distribution (Gragnaniello 2023), PatchCraft texture contrast, screenshot forensics.
          Plus RIGID drift features (15 features measuring stability under Gaussian noise). SVM
          classifier on top.
        </p>
        <p>
          <span className="comment">// screenshot specialist:</span> a separate 15-feature SVM
          trained only on screenshot data — because the main model was failing on screenshots
          for the right reasons (camera-specific signals don't apply).{" "}
          <span className="text-accent">96.6%</span> on AI screenshots.
        </p>
        <p>
          <span className="comment">// honest limitations:</span> video-frame screenshots
          (H.264 codec smoothing looks like AI textures — left as an open fourth-category
          problem), small training set, EXIF injection. The blog series covers accuracy going
          from 99.2% → 84.8% and why that's more correct, not worse.
        </p>
      </>
    ),
  },
];

type SmallProject = {
  name: string;
  language: string;
  tagline: string;
  body: string;
  stack: string[];
  repo?: string;
};

const SECONDARY: SmallProject[] = [
  {
    name: "Bastion",
    language: "Kotlin",
    tagline: "Selective UI-component blocking on Android.",
    body: "Fine-grained system to selectively block addictive UI components (short-form video feeds) while keeping the rest of the app usable. Uses Android Accessibility Services to intercept UI events and modify interaction flows at runtime. Rule-based filtering over view hierarchies. No root required.",
    stack: ["Kotlin", "Android", "Accessibility Services"],
  },
];

function FeatureCard({ p }: { p: FeatureProject }) {
  return (
    <article className="panel overflow-hidden">
      <header className="border-b border-border bg-background/40 px-5 py-3 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-baseline gap-3 flex-wrap">
          <h3 className="text-foreground font-semibold">{p.name}</h3>
          <span className="comment">·</span>
          <span className="chip chip-accent">{p.language}</span>
          <span className="chip">status: {p.status}</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors"
          >
            <Github size={13} /> source
          </a>
          {p.blog && (
            <a
              href={p.blog}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors"
            >
              <ExternalLink size={13} /> blog
            </a>
          )}
        </div>
      </header>
      <div className="p-5 space-y-4 text-[14px] text-foreground/85 font-sans leading-relaxed">
        <p className="text-foreground font-medium">{p.tagline}</p>
        {p.body}
        <div className="pt-2 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

function SmallCard({ p }: { p: SmallProject }) {
  return (
    <article className="panel p-5 space-y-3">
      <div className="flex items-baseline gap-3 flex-wrap">
        <h3 className="text-foreground font-semibold">{p.name}</h3>
        <span className="chip chip-accent">{p.language}</span>
      </div>
      <p className="text-foreground font-medium text-[14px]">{p.tagline}</p>
      <p className="text-[14px] text-foreground/80 font-sans leading-relaxed">{p.body}</p>
      <div className="flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="chip">{s}</span>
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6">
        {FEATURED.map((p) => (
          <FeatureCard key={p.name} p={p} />
        ))}
      </div>

      <div className="pt-2">
        <div className="comment text-xs mb-3">// also</div>
        <div className="grid gap-4 md:grid-cols-2">
          {SECONDARY.map((p) => (
            <SmallCard key={p.name} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
