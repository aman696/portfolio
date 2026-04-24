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
      "Built InterxTV — a video streaming platform with embedded quizzes and gamification for retention.",
      "Added real-time analytics, progress tracking, and content management for paid/free tiers.",
      "Integrated speech-to-text and sign-language interpreter tooling, increasing accessibility by ~30%.",
      "Automated H5P workflows with Python + UiPath, cutting manual video production effort by ~80%.",
    ],
  },
  {
    company: "AI Gym Tool",
    title: "Freelance",
    period: "Dec 2024 — Feb 2025",
    location: "Remote",
    bullets: [
      "Built a tool to track exercise form, generate workout routines, and produce diet plans.",
      "Computer vision + ML pipeline for real-time form analysis; accuracy improved ~25% over baseline.",
      "Python + MongoDB backend, React frontend.",
    ],
  },
];

export function Experience() {
  return (
    <ol className="space-y-8">
      {ROLES.map((r) => (
        <li key={r.company} className="grid gap-3 md:grid-cols-[200px_1fr]">
          <div className="text-xs text-muted-foreground space-y-1">
            <div>{r.period}</div>
            <div className="comment">{r.location.toLowerCase()}</div>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h3 className="text-foreground font-semibold">{r.title}</h3>
              <span className="comment">@</span>
              <span className="text-accent">{r.company}</span>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] text-foreground/85 font-sans leading-relaxed">
              {r.bullets.map((b, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent select-none mt-1">›</span>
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
