const GROUPS: { label: string; items: string[] }[] = [
  { label: "languages", items: ["Python", "C++", "Rust", "JavaScript", "Kotlin"] },
  { label: "backend & ml", items: ["FastAPI", "Flask", "PyTorch", "scikit-learn", "Signal Processing"] },
  { label: "databases", items: ["MongoDB", "MySQL"] },
  { label: "tools", items: ["Git", "Selenium", "BeautifulSoup", "UiPath"] },
  { label: "core cs", items: ["DSA", "OS", "Computer Networks", "Systems Design", "Linear Algebra"] },
];

export function Skills() {
  return (
    <dl className="divide-y divide-border border border-border rounded-md overflow-hidden">
      {GROUPS.map((g) => (
        <div key={g.label} className="grid grid-cols-[140px_1fr] sm:grid-cols-[180px_1fr] gap-4 px-4 py-3 bg-surface">
          <dt className="text-xs text-muted-foreground self-center">{g.label}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {g.items.map((item) => (
              <span key={item} className="chip">{item}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
