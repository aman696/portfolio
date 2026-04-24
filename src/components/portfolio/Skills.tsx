import { Note } from "./Section";

const GROUPS: { label: string; items: string[] }[] = [
  { label: "languages",   items: ["Rust 2024", "Python", "C++", "Kotlin", "TypeScript"] },
  { label: "rust stack",  items: ["tokio", "rustls", "hickory-resolver", "bumpalo", "html5ever", "cssparser", "Boa (planned)"] },
  { label: "ml / dsp",    items: ["scikit-learn", "cuML (RTX 4060)", "NumPy", "SciPy", "PyWavelets", "OpenCV", "Pillow"] },
  { label: "backend",     items: ["FastAPI", "Uvicorn", "Flask"] },
  { label: "data",        items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { label: "ops / qa",    items: ["pytest", "Playwright", "GitHub Actions", "cargo audit", "clippy -D warnings"] },
  { label: "android",     items: ["Kotlin", "Accessibility Services"] },
  { label: "foundations", items: ["DSA", "OS", "Networks", "Linear algebra", "Probability"] },
];

export function Skills() {
  return (
    <dl className="divide-y divide-border border-y border-border">
      {GROUPS.map((g) => (
        <div key={g.label} className="grid grid-cols-12 items-baseline gap-x-4 gap-y-2 py-4">
          <dt className="col-span-12 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground md:col-span-3">
            {g.label}
          </dt>
          <dd className="col-span-12 flex flex-wrap gap-1.5 md:col-span-9">
            {g.items.map((it) => (
              <span key={it} className="tag">{it}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SkillsSide() {
  return (
    <>
      <Note k="primary"   v="rust · python" />
      <Note k="secondary" v="kotlin · c++" />
      <Note k="learning"  v="WebGPU · MLIR" />
      <div className="my-2 rule-h" />
      <Note k="tooling"   v="vim · git · arch" />
    </>
  );
}
