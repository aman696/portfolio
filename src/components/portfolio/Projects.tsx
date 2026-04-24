import { Github, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type FeatureProject = {
  index: string;
  name: string;
  subtitle: string;
  status: string;
  year: string;
  repo: string;
  blog?: string;
  tagline: string;
  body: ReactNode;
  stack: string[];
};

const FEATURED: FeatureProject[] = [
  {
    index: "01",
    name: "Ferrum",
    subtitle: "Rust · Browser engine",
    status: "pre-alpha",
    year: "2025—",
    repo: "https://github.com/aman696/browser",
    tagline: "A privacy-first browser engine, written from scratch.",
    stack: ["Rust 2024", "rustls", "hickory-resolver", "tokio", "bumpalo", "Boa"],
    body: (
      <>
        <p>
          Not a wrapper around Chromium or WebKit — an actual ground-up
          reimplementation. The privacy model isn't a feature toggle; it's baked
          into the architecture.
        </p>
        <ul className="space-y-1.5 font-sans text-[15px] text-foreground/85">
          <li className="flex gap-3"><span className="mt-2 inline-block h-px w-4 shrink-0 bg-accent-rust" /> Third-party cookies blocked at the network layer.</li>
          <li className="flex gap-3"><span className="mt-2 inline-block h-px w-4 shrink-0 bg-accent-rust" /> DNS-over-HTTPS by default. No system resolver.</li>
          <li className="flex gap-3"><span className="mt-2 inline-block h-px w-4 shrink-0 bg-accent-rust" /> Canvas fingerprinting returns noise.</li>
          <li className="flex gap-3"><span className="mt-2 inline-block h-px w-4 shrink-0 bg-accent-rust" /> No telemetry, no AI features, no auto-updates phoning home.</li>
          <li className="flex gap-3"><span className="mt-2 inline-block h-px w-4 shrink-0 bg-accent-rust" /> HTTPS enforced with hard-fail on downgrade — no warn-and-proceed.</li>
        </ul>
        <p>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Status —</span>{" "}
          URL parser and HTML tokenizer/parser+DOM complete. HTTP/HTTPS fetch in
          progress. CSS, layout, rendering not started. Multi-crate workspace —{" "}
          <em className="font-serif italic text-accent-rust">net, html, css, layout, render, js, security, browser</em>.
          Every network request routes through a single <span className="text-foreground">NetworkContext</span>;
          there is no path for a crate to bypass privacy policy.
        </p>
        <p>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">JS engine —</span>{" "}
          Boa, a pure-Rust ECMAScript VM. No V8, no SpiderMonkey; embedding a C++
          JS engine would be a memory-safety regression. Bytecode VM, not JIT,
          deliberately — JIT spraying is a real browser attack class. The speed
          tradeoff is acknowledged and documented.
        </p>
      </>
    ),
  },
  {
    index: "02",
    name: "AI Image Detector",
    subtitle: "Python · Signal processing · SVM",
    status: "active",
    year: "2026",
    repo: "https://github.com/aman696/aidetector",
    blog: "https://aidetector.hashnode.dev",
    tagline: "Rule-based AI image detection — no deep learning backbone.",
    stack: ["Python", "scikit-learn", "FastAPI", "NumPy", "OpenCV", "SVM"],
    body: (
      <>
        <p>
          Built on published forensics research. The constraint was deliberate:
          test the ceiling of classical signal processing before reaching for
          neural nets.
        </p>
        <p>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Main model —</span>{" "}
          79 features, 9 analyzers: FFT frequency spectrum (Durall 2020), RGB
          covariance eigenvalue ratios (Corvi 2023), EXIF forensics, sensor
          noise / PRNU, DCT block distribution, Error Level Analysis, edge
          distribution (Gragnaniello 2023), PatchCraft texture contrast,
          screenshot forensics. Plus RIGID drift features (15 features measuring
          stability under Gaussian noise). SVM classifier on top.
        </p>
        <p>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Screenshot specialist —</span>{" "}
          a separate 15-feature SVM trained only on screenshot data, because the
          main model was failing on screenshots for the right reasons (camera-specific
          signals don't apply). <span className="text-accent-rust">96.6%</span> on
          AI screenshots.
        </p>
        <p>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Honest limits —</span>{" "}
          video-frame screenshots (H.264 codec smoothing looks like AI textures —
          left as an open fourth-category problem), small training set, EXIF
          injection. The blog series covers accuracy going from 99.2% → 84.8%
          and why that's more correct, not worse.
        </p>
      </>
    ),
  },
];

type SmallProject = {
  index: string;
  name: string;
  subtitle: string;
  year: string;
  tagline: string;
  body: string;
  stack: string[];
  repo?: string;
};

const SECONDARY: SmallProject[] = [
  {
    index: "03",
    name: "Bastion",
    subtitle: "Kotlin · Android · Accessibility",
    year: "2025—",
    tagline: "Selective UI-component blocking on Android.",
    body: "Fine-grained system to selectively block addictive UI components (short-form video feeds) while keeping the rest of the app usable. Uses Android Accessibility Services to intercept UI events and modify interaction flows at runtime. Rule-based filtering over view hierarchies. No root required.",
    stack: ["Kotlin", "Android", "Accessibility Services"],
  },
  {
    index: "04",
    name: "InterxTV",
    subtitle: "Python · React · Streaming",
    year: "2024",
    tagline: "Interactive video streaming with embedded assessment.",
    body: "Video streaming platform with embedded quizzes, real-time analytics, and AI accessibility (STT, sign-language interpretation). Cut H5P production effort by ~80% via a Python + UiPath automation pipeline. Built end-to-end during the Quant Scientist internship.",
    stack: ["Python", "React", "FastAPI", "UiPath"],
  },
];

function FeatureRow({ p }: { p: FeatureProject }) {
  return (
    <article className="grid grid-cols-12 gap-x-4 gap-y-6 py-12 first:pt-0 last:pb-0">
      <div className="col-span-12 md:col-span-5">
        <div className="font-mono text-[11px] text-muted-foreground">
          {p.index} / featured
        </div>
        <h3 className="mt-2 font-serif text-4xl font-medium tracking-tight md:text-5xl">
          {p.name}
        </h3>
        <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-accent-rust">
          {p.subtitle}
        </div>
        <p className="mt-4 max-w-md font-serif text-lg italic leading-snug text-foreground/85">
          {p.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs">
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent-rust"
          >
            <Github size={13} /> source
          </a>
          {p.blog && (
            <a
              href={p.blog}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent-rust"
            >
              <ArrowUpRight size={13} /> blog
            </a>
          )}
          <span className="text-muted-foreground">status: {p.status}</span>
          <span className="text-muted-foreground">{p.year}</span>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
      </div>

      <div className="col-span-12 space-y-5 text-pretty text-[15px] leading-relaxed text-foreground/85 md:col-span-7">
        {p.body}
      </div>
    </article>
  );
}

function SmallRow({ p }: { p: SmallProject }) {
  return (
    <article className="grid grid-cols-12 items-baseline gap-4 py-8">
      <div className="col-span-1 font-mono text-xs text-muted-foreground">
        {p.index}
      </div>
      <div className="col-span-11 md:col-span-4">
        <h3 className="font-serif text-2xl font-medium tracking-tight md:text-3xl">
          {p.name}
        </h3>
        <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-accent-rust">
          {p.subtitle}
        </div>
      </div>
      <div className="col-span-12 text-pretty text-sm text-foreground/80 md:col-span-5">
        <p className="font-serif text-base italic text-foreground">{p.tagline}</p>
        <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
      </div>
      <div className="col-span-12 flex flex-wrap items-baseline justify-end gap-2 font-mono text-[11px] md:col-span-2">
        <span className="text-muted-foreground">{p.year}</span>
        {p.stack.slice(0, 2).map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <div className="space-y-12">
      <div className="divide-y divide-border border-y border-border">
        {FEATURED.map((p) => (
          <FeatureRow key={p.name} p={p} />
        ))}
      </div>

      <div>
        <div className="mb-2 flex items-end justify-between gap-6 border-b border-border pb-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Also — smaller things
          </div>
          <a
            href="https://github.com/aman696"
            target="_blank"
            rel="noreferrer noopener"
            className="font-mono text-xs text-muted-foreground underline-wave hover:text-foreground"
          >
            [ full archive on GitHub ]
          </a>
        </div>
        <div className="divide-y divide-border">
          {SECONDARY.map((p) => (
            <SmallRow key={p.name} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
