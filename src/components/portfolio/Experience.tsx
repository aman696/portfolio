type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  bullets: string[];
};

const ROLES: Role[] = [
  {
    company: "Quant Scientist",
    title: "Software Developer Intern",
    period: "Feb 2024 — Nov 2024",
    location: "Remote",
    bullets: [
      "Built InterxTV — a video streaming platform with embedded quizzes, gamification, and progress tracking for paid/free tiers.",
      "Added real-time analytics and a content management system covering both subscriber and free content workflows.",
      "Integrated speech-to-text and a sign-language interpreter pipeline; raised measured accessibility coverage by ~30%.",
      "Automated H5P production with Python + UiPath, cutting manual video preparation effort by ~80%.",
    ],
  },
  {
    company: "AI Gym Tool",
    title: "Freelance Engineer",
    period: "Dec 2024 — Feb 2025",
    location: "Remote",
    bullets: [
      "Built a tool that tracks exercise form, generates workout routines, and produces individualised diet plans.",
      "Computer-vision + ML pipeline for real-time form analysis; ~25% accuracy improvement over the original baseline.",
      "Python + MongoDB backend, React frontend, deployed end-to-end.",
    ],
  },
];

export function Experience() {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {ROLES.map((r, i) => (
        <li key={r.company} className="grid grid-cols-12 items-start gap-4 py-8">
          <div className="col-span-1 font-mono text-xs text-muted-foreground">
            {String(i + 1).padStart(2, "0")}
          </div>
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-accent-rust">
              {r.period}
            </div>
            <div className="mt-1 font-mono text-xs text-muted-foreground">
              {r.location.toLowerCase()}
            </div>
          </div>
          <div className="col-span-12 md:col-span-8">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h3 className="font-serif text-2xl tracking-tight text-foreground">
                {r.title}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">at</span>
              <span className="font-serif text-xl italic text-accent-rust">
                {r.company}
              </span>
            </div>
            <ul className="mt-4 space-y-2 text-pretty text-[15px] leading-relaxed text-foreground/85">
              {r.bullets.map((b, k) => (
                <li key={k} className="flex gap-3">
                  <span className="mt-2 inline-block h-px w-4 shrink-0 bg-accent-rust" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
