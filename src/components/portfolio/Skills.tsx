const GROUPS: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Rust", "Python", "C++", "Kotlin", "JavaScript / TS"] },
  { label: "Backend & ML", items: ["FastAPI", "Flask", "PyTorch", "scikit-learn", "Signal Processing", "OpenCV"] },
  { label: "Systems", items: ["Tokio", "rustls", "hickory-resolver", "Boa (JS engine)", "bumpalo"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { label: "Tools", items: ["Git", "Selenium", "BeautifulSoup", "UiPath", "Wireshark"] },
  { label: "Foundations", items: ["DSA", "OS internals", "Networks", "Linear Algebra", "Probability"] },
];

export function Skills() {
  return (
    <dl className="divide-y divide-border border-y border-border">
      {GROUPS.map((g) => (
        <div
          key={g.label}
          className="grid grid-cols-12 items-baseline gap-4 py-5"
        >
          <dt className="col-span-12 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground md:col-span-3">
            {g.label}
          </dt>
          <dd className="col-span-12 flex flex-wrap gap-1.5 md:col-span-9">
            {g.items.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
