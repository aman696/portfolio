import { Github, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { FerrumTrace } from "./FerrumTrace";
import { DetectorDemo } from "./DetectorDemo";


type Status = "ok" | "warn" | "stub";

type CrateRow = { name: string; what: string; status: Status; note?: string };
type CitationRow = { paper: string; year: string; impl: string };
type ChangeRow = { date: string; line: string };

type Project = {
  no: string;
  name: string;
  oneLine: string;
  language: string;
  license?: string;
  repo: string;
  blog?: string;
  /** "What it is, in plain words" */
  what: ReactNode;
  /** "What's actually shipped right now" — bullet list */
  shipped: string[];
  /** Optional crate / module status table */
  table?: { heading: [string, string, string]; rows: CrateRow[] };
  /** Optional interactive demo panel + caption */
  demo?: { caption: string; node: ReactNode };
  /** Optional citation strip */
  citations?: CitationRow[];
  /** Optional changelog strip */
  changelog?: ChangeRow[];
  /** Honest limits */
  limits: string[];
  stack: string[];
};

const FERRUM: Project = {
  no: "P-01",
  name: "Ferrum",
  oneLine:
    "A privacy-first browser engine, written from scratch in Rust. Privacy is an architectural constraint — not a settings toggle.",
  language: "Rust 2024",
  license: "MPL-2.0",
  repo: "https://github.com/aman696/browser",
  what: (
    <>
      <p>
        Not a fork of Chromium or WebKit. A multi-crate Cargo workspace where
        every networking call is forced through a single{" "}
        <code className="font-mono text-[13px] text-foreground">NetworkContext</code>{" "}
        in <code className="font-mono text-[13px] text-foreground">crates/net</code>.
        That single chokepoint is how privacy survives contact with future code:
        no other crate is permitted to touch a socket, so there is no path to
        bypass policy.
      </p>
      <p>
        Started life as a C++ prototype to learn how browsers work; that
        prototype proved the architecture and was then rewritten into Rust.
      </p>
    </>
  ),
  shipped: [
    "HTTPS enforced; downgrades hard-fail (no warn-and-proceed dialog).",
    "DNS-over-HTTPS via hickory-resolver to Cloudflare 1.1.1.1; system DNS never used.",
    "SSRF blocks for RFC 1918, CGN (100.64.0.0/10), loopback, and IPv4-mapped IPv6.",
    "rustls with TLS 1.2 minimum pin; no OpenSSL; no system-cert bypass.",
    "HSTS in-memory store; redirect cap of 5 with downgrade guard; CRLF-injection blocked.",
    "Response cap 50 MB · connect timeout 10 s · read timeout 30 s.",
    "CI on Linux + Windows: fmt · clippy -D warnings · test · cargo audit on every push.",
  ],
  table: {
    heading: ["crate", "what it does", "status"],
    rows: [
      { name: "crates/net",      what: "HTTP/HTTPS, TLS, DoH DNS, HSTS, SSRF",  status: "ok",   note: "production-hardened" },
      { name: "crates/html",     what: "HTML tokenizer + DOM (html5ever)",      status: "warn", note: "integration pending" },
      { name: "crates/css",      what: "Parsing + cascade (cssparser)",         status: "stub" },
      { name: "crates/layout",   what: "Box model + layout engine",             status: "stub" },
      { name: "crates/render",   what: "Painting + compositing",                status: "stub" },
      { name: "crates/js",       what: "JS engine — Boa (pure-Rust VM)",        status: "stub", note: "audit complete" },
      { name: "crates/security", what: "Privacy / security policy",             status: "stub" },
      { name: "crates/browser",  what: "Top-level binary",                      status: "warn", note: "fetches URL · sample HTML fallback" },
    ],
  },
  demo: {
    caption:
      "Watch a request move through the net crate's gates — or get killed by one. Pick a scenario.",
    node: <FerrumTrace />,
  },
  changelog: [
    { date: "2026-04",     line: "net crate hardening pass · 50 MB response cap, redirect downgrade guard." },
    { date: "2026-03",     line: "Boa audit completed (docs/decisions/boa-audit.md) — no V8/SpiderMonkey." },
    { date: "2026-02",     line: "C++ prototype retired; rewritten as Rust Cargo workspace." },
  ],
  limits: [
    "Response decompression (gzip/brotli), connection pooling, cookie jar, sub-resource loading not yet in net.",
    "JS engine integration into crates/js has not started; only the audit is done.",
    "No layout, render, or CSS yet — this engine cannot draw a page.",
  ],
  stack: ["Rust 2024", "tokio", "rustls", "hickory-resolver", "bumpalo", "html5ever", "Boa"],
};

const AIDET: Project = {
  no: "P-02",
  name: "AI Image Detector",
  oneLine:
    "Rule-based detection of AI-generated images using nine published forensics methods, an SVM, and a separate specialist model for screenshots.",
  language: "Python",
  repo: "https://github.com/aman696/aidetector",
  blog: "https://aidetector.hashnode.dev",
  what: (
    <>
      <p>
        Built on published research. The constraint was deliberate: see how far
        classical signal processing can go before reaching for a neural net.
        Nine analyzers extract 79 features per image, then a single SVM
        decides. Plus a 15-feature{" "}
        <span className="text-foreground">RIGID</span> drift band that measures
        how stable each feature is when you add Gaussian noise — AI images and
        real photos drift differently.
      </p>
      <p>
        Screenshots needed their own model. The main detector was failing on
        screenshots for the right reasons (no camera-specific signals), so I
        trained a separate 15-feature SVM on screenshot data only. It hits
        96.6% on AI screenshots.
      </p>
    </>
  ),
  shipped: [
    "Main SVM: 79 features across 9 analyzers · cuML on RTX 4060 + 16-core CPU feature extraction.",
    "Screenshot specialist SVM: 15 features (GLCM, LBP, Haar wavelets, FFT radial slope, histogram bimodality).",
    "JPEG augmentation training pipeline (Q=70/Q=80/0.75× resize) — ITW-SM 2025 recipe.",
    "FastAPI web UI with drag-and-drop, plain-English per-method scores, screenshot toggle.",
    "CLI for single image, batch folder, training, evaluation, real screenshot generation via Playwright.",
    "83+ pytest tests · per-analyzer plain-English explanations.",
  ],
  demo: {
    caption:
      "Three real runs of the model, replayed with unedited scores — including one it gets wrong.",
    node: <DetectorDemo />,
  },
  citations: [
    { paper: "Durall et al. — Unmasking DeepFakes with simple Features", year: "2020", impl: "fft_analyzer.py · 4 features" },
    { paper: "Corvi et al. — Intriguing Properties of Synthetic Images", year: "2023", impl: "eigen_analyzer.py · 12 features" },
    { paper: "Frank et al. — Frequency Analysis for Deep Fake Recognition", year: "ICML 2020", impl: "dct_analyzer.py · 8 features" },
    { paper: "Gragnaniello et al. — Are GAN images easy to detect?", year: "ICME 2021", impl: "noise_analyzer.py · 11 features" },
    { paper: "Gragnaniello et al. — Raising the Bar of AI-image Detection", year: "CVPR 2023", impl: "gradient_analyzer.py · 5 features" },
    { paper: "Zhong et al. — PatchCraft", year: "2023", impl: "patchcraft_analyzer.py · 3 features" },
    { paper: "RIGID — Training-Free Detection via Feature Drift", year: "2024", impl: "_compute_drift_features() · 15 features" },
    { paper: "Konstantinidou et al. — ITW-SM In-the-Wild Social Media", year: "2025", impl: "augment_dataset_with_jpeg()" },
    { paper: "Ng / Thongkamwitoon — recaptured image forensics", year: "—", impl: "screenshot_classifier.py · 15 features" },
  ],
  changelog: [
    { date: "2026-03", line: "Screenshot specialist SVM shipped — 96.6% on AI screenshots (28/29)." },
    { date: "2026-02", line: "Honest accuracy correction: 99.2% → 84.8% after JPEG augmentation. Blog post." },
    { date: "2026-02", line: "First public release · 9 analyzers · 79-feature main SVM." },
  ],
  limits: [
    "Instagram Reels / TikTok / video-frame screenshots fail in both models — H.264 smoothing reads as AI texture (open 4th-category problem).",
    "Main model trained on ~50 real + ~51 AI images; limited generalization to novel generators.",
    "AI images with injected EXIF can partially fool metadata analysis.",
    "Sub-256 px images reduce PatchCraft + FFT reliability.",
  ],
  stack: ["Python 3.8+", "scikit-learn", "cuML", "FastAPI", "OpenCV", "PyWavelets", "Playwright", "pytest"],
};

const BASTION: Project = {
  no: "P-03",
  name: "Bastion",
  oneLine:
    "Selective UI-component blocking on Android — kill the addictive surface, keep the rest of the app usable.",
  language: "Kotlin",
  repo: "https://github.com/aman696/Bastion",
  what: (
    <p>
      Most "focus" apps block whole apps. Bastion is finer-grained: it lets you
      block specific UI components (the short-form video feed, the suggested
      reels strip) while leaving the messaging, search, and notifications side
      of the same app working. Built on Android Accessibility Services to
      intercept UI events and rewrite interaction flows at runtime against a
      rule set. No root required.
    </p>
  ),
  shipped: [
    "Accessibility-Services pipeline that walks the live view hierarchy.",
    "Rule engine for matching specific surfaces (feed scrollers, autoplay tiles).",
    "On-device — no network round-trip per event.",
  ],
  limits: [
    "Per-app rule packs need to be hand-authored for each target surface.",
    "Vendor skins (MIUI, OneUI) can rename view classes between releases.",
  ],
  stack: ["Kotlin", "Android SDK", "Accessibility Services"],
};

/* ------------------------------ rendering ------------------------------ */

function StatusDot({ s }: { s: Status }) {
  const cls = s === "ok" ? "dot-ok" : s === "warn" ? "dot-warn" : "dot-stub";
  const label = s === "ok" ? "working" : s === "warn" ? "partial" : "stub";
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`dot ${cls}`} aria-hidden />
      <span className="font-mono text-[11px] tabular text-muted-foreground">{label}</span>
    </span>
  );
}

function ProjectBlock({ p }: { p: Project }) {
  return (
    <article className="grid grid-cols-12 gap-x-6 gap-y-8 py-12 first:pt-0 last:border-b-0 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-border">
      {/* head */}
      <header className="col-span-12">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11px] tabular text-muted-foreground">
          <span className="text-oxide">{p.no}</span>
          <span>·</span>
          <span>{p.language}</span>
          {p.license ? (
            <>
              <span>·</span>
              <span>{p.license}</span>
            </>
          ) : null}
        </div>
        <h3 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {p.name}
        </h3>
        <p className="mt-3 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground">
          {p.oneLine}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[12px]">
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="link inline-flex items-center gap-1.5 text-foreground"
          >
            <Github size={13} aria-hidden /> source
          </a>
          {p.blog ? (
            <a
              href={p.blog}
              target="_blank"
              rel="noreferrer noopener"
              className="link inline-flex items-center gap-1.5 text-foreground"
            >
              <ArrowUpRight size={13} aria-hidden /> writeup
            </a>
          ) : null}
          <div className="flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
        </div>
      </header>

      {/* body grid */}
      <div className="col-span-12 grid grid-cols-12 gap-x-6 gap-y-8">
        {/* what it is */}
        <div className="col-span-12 md:col-span-7">
          <div className="label mb-2">what it is</div>
          <div className="space-y-3 text-pretty text-[15px] leading-relaxed text-foreground/85">
            {p.what}
          </div>
        </div>

        {/* shipped */}
        <div className="col-span-12 md:col-span-5">
          <div className="label mb-2">shipped</div>
          <ul className="space-y-1.5 text-[14px] leading-relaxed text-foreground/85">
            {p.shipped.map((b, i) => (
              <li key={i} className="grid grid-cols-[14px_1fr] gap-2">
                <span className="mt-2 inline-block h-px w-3 self-start bg-oxide" aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* interactive demo */}
        {p.demo ? (
          <div className="col-span-12">
            <div className="label mb-2">try it</div>
            <p className="mb-3 max-w-3xl text-pretty text-[14px] leading-relaxed text-muted-foreground">
              {p.demo.caption}
            </p>
            {p.demo.node}
          </div>
        ) : null}

        {/* status table */}
        {p.table ? (
          <div className="col-span-12">
            <div className="label mb-2">module status</div>
            <div className="overflow-x-auto rounded-sm border border-border">
              <table className="w-full border-collapse font-mono text-[12px] tabular">
                <thead>
                  <tr className="bg-muted/60">
                    {p.table.heading.map((h) => (
                      <th key={h} className="border-b border-border px-3 py-2 text-left font-medium text-muted-foreground">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.table.rows.map((r) => (
                    <tr key={r.name} className="border-b border-border last:border-b-0">
                      <td className="px-3 py-2 text-foreground whitespace-nowrap">{r.name}</td>
                      <td className="px-3 py-2 text-foreground/80">
                        {r.what}
                        {r.note ? (
                          <span className="text-muted-foreground"> · {r.note}</span>
                        ) : null}
                      </td>
                      <td className="px-3 py-2"><StatusDot s={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {/* citations */}
        {p.citations ? (
          <div className="col-span-12">
            <div className="label mb-2">papers implemented</div>
            <ol className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-2">
              {p.citations.map((c, i) => (
                <li key={i} className="grid grid-cols-[20px_1fr] gap-2 font-mono text-[12px] tabular leading-snug">
                  <span className="text-oxide">[{String(i + 1).padStart(2, "0")}]</span>
                  <span className="text-foreground/85">
                    {c.paper}{" "}
                    <span className="text-muted-foreground">· {c.year}</span>
                    <br />
                    <span className="text-muted-foreground">→ {c.impl}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {/* known limits */}
        <div className="col-span-12 md:col-span-7">
          <div className="label mb-2">known limits</div>
          <ul className="space-y-1.5 text-[14px] leading-relaxed text-foreground/80">
            {p.limits.map((l, i) => (
              <li key={i} className="grid grid-cols-[14px_1fr] gap-2">
                <span className="mt-1.5 self-start font-mono text-[11px] text-muted-foreground">!</span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* changelog */}
        {p.changelog ? (
          <div className="col-span-12 md:col-span-5">
            <div className="label mb-2">changelog</div>
            <ol className="space-y-1.5 font-mono text-[12px] tabular leading-snug">
              {p.changelog.map((c, i) => (
                <li key={i} className="grid grid-cols-[60px_1fr] gap-3">
                  <span className="text-muted-foreground">{c.date}</span>
                  <span className="text-foreground/85">{c.line}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <div>
      {[FERRUM, AIDET, BASTION].map((p) => (
        <ProjectBlock key={p.no} p={p} />
      ))}
    </div>
  );
}
