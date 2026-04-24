import { Note } from "./Section";

type Role = {
  org: string;
  title: string;
  period: string;
  location: string;
  brief: string;
  shipped: string[];
};

const ROLES: Role[] = [
  {
    org: "Quant Scientist",
    title: "Software Developer Intern",
    period: "Feb 2024 – Nov 2024",
    location: "Remote",
    brief:
      "Built InterxTV end-to-end — a video streaming platform with embedded assessment, real-time analytics and an automated H5P production pipeline.",
    shipped: [
      "Embedded quizzes and gamification inside the video player; per-user progress tracking for paid and free tiers.",
      "Real-time analytics + content management for both subscriber and free workflows.",
      "STT + sign-language interpreter pipeline; measured accessibility coverage up ~30%.",
      "Python + UiPath automation for H5P production; manual prep effort cut by ~80%.",
    ],
  },
  {
    org: "Independent",
    title: "Freelance Engineer — AI Form-Tracking Tool",
    period: "Dec 2024 – Feb 2025",
    location: "Remote",
    brief:
      "Computer-vision tool that tracks exercise form, generates routines, and outputs a diet plan from user inputs.",
    shipped: [
      "Real-time pose / form analysis; ~25% accuracy improvement over the original baseline.",
      "Python + MongoDB backend, React frontend, deployed end-to-end.",
    ],
  },
];

export function Experience() {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {ROLES.map((r, i) => (
        <li key={r.org} className="grid grid-cols-12 gap-x-4 gap-y-3 py-7">
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-[11px] tabular text-oxide">
              {String(i + 1).padStart(2, "0")} · {r.period}
            </div>
            <div className="font-mono text-[11px] tabular text-muted-foreground">
              {r.location.toLowerCase()}
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {r.title}
              </h3>
              <span className="font-mono text-[11px] text-muted-foreground">@</span>
              <span className="font-mono text-[12px] text-foreground">{r.org}</span>
            </div>
            <p className="mt-2 text-pretty text-[15px] leading-relaxed text-muted-foreground">
              {r.brief}
            </p>
            <ul className="mt-3 space-y-1.5 text-[14px] leading-relaxed text-foreground/80">
              {r.shipped.map((b, k) => (
                <li key={k} className="grid grid-cols-[14px_1fr] gap-2">
                  <span className="mt-2 inline-block h-px w-3 self-start bg-oxide" aria-hidden />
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

export function ExperienceSide() {
  return (
    <>
      <Note k="employed" v="2024 – 2025" />
      <Note k="domain"   v="streaming · cv" />
      <Note k="impact"   v="~80% mech. work cut" />
      <div className="my-2 rule-h" />
      <Note k="now"      v={<span className="text-oxide">open to roles</span>} />
    </>
  );
}
