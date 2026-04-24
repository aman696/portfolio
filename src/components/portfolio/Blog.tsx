import { ArrowUpRight } from "lucide-react";

type Post = {
  title: string;
  date: string;
  summary: string;
  url: string;
};

const POSTS: Post[] = [
  {
    title: "Can We Detect AI Images Without Deep Learning?",
    date: "2025-02-15",
    summary:
      "Introduction to the project and why the whole thing avoids a neural backbone — testing the ceiling of classical signal processing first.",
    url: "https://aidetector.hashnode.dev/can-we-detect-ai-images-without-deep-learning",
  },
  {
    title: "From 99.2% to 84.8%: How I made my AI detector actually better by making it worse",
    date: "2025-02-27",
    summary:
      "Fixed social-media compression handling. The headline accuracy dropped, and that was the right move — generalization > leaderboard.",
    url: "https://aidetector.hashnode.dev/from-992-to-848-how-i-made-my-ai-detector-actually-better-by-making-it-worse",
  },
  {
    title: "I Built a Dedicated Screenshot Classifier Because My AI Detector Had an Identity Crisis",
    date: "2025-03-04",
    summary:
      "The main model was failing on screenshots for valid reasons (no camera signals). Built a 15-feature specialist SVM instead of forcing one model to do both.",
    url: "https://aidetector.hashnode.dev/i-built-a-dedicated-screenshot-classifier-because-my-ai-detector-had-an-identity-crisis",
  },
];

function fmtDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function Blog() {
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground mb-4">
        <span className="comment">// from</span>{" "}
        <a className="link-quiet" href="https://aidetector.hashnode.dev" target="_blank" rel="noreferrer noopener">
          aidetector.hashnode.dev
        </a>
      </p>
      <ul className="divide-y divide-border border border-border rounded-md overflow-hidden">
        {POSTS.map((p) => (
          <li key={p.url}>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-start gap-4 p-4 bg-surface hover:bg-muted/40 transition-colors"
            >
              <div className="text-xs text-muted-foreground w-24 shrink-0 pt-0.5 hidden sm:block">
                {fmtDate(p.date)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-foreground font-medium group-hover:text-accent transition-colors leading-snug">
                    {p.title}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    className="text-muted-foreground group-hover:text-accent shrink-0 transition-colors mt-0.5"
                  />
                </div>
                <div className="text-xs text-muted-foreground sm:hidden mt-1">{fmtDate(p.date)}</div>
                <p className="mt-1.5 text-[13.5px] text-foreground/75 font-sans leading-relaxed">
                  {p.summary}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
