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
      "An end-to-end fitness assistant: a computer-vision system that watches the user perform an exercise, scores their form against reference joint angles in real time, and uses those results — plus user inputs like goal, weight, and dietary preference — to generate a personalised workout routine and matching diet plan.",
    shipped: [
      "MediaPipe-based pose estimation pipeline with per-exercise rule sets (depth, alignment, tempo); flagged form errors with corrective cues.",
      "Improved form-classification accuracy by ~25% over the original baseline by tightening joint-angle thresholds and adding per-rep state machines.",
      "Routine + diet generator built on the user profile and tracked progress, with macro targets and exercise substitutions.",
      "Python + FastAPI backend with MongoDB for user data and session history; React frontend; deployed end-to-end.",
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
  return null;
}
