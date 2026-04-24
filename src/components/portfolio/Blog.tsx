import { ArrowUpRight } from "lucide-react";

type Post = {
  title: string;
  date: string;
  read: string;
  summary: string;
  url: string;
};

const POSTS: Post[] = [
  {
    title: "Can We Detect AI Images Without Deep Learning?",
    date: "2026-02-15",
    read: "4 min",
    summary:
      "No transformers, no fine-tuning. Just signal processing, an SVM, and a stack of papers. The premise of the project and why the whole thing avoids a neural backbone.",
    url: "https://aidetector.hashnode.dev/can-we-detect-ai-images-without-deep-learning",
  },
  {
    title: "From 99.2% to 84.8%: How I made my AI detector actually better by making it worse",
    date: "2026-02-27",
    read: "6 min",
    summary:
      "Fixed social-media compression handling. The headline number dropped, and that was the right move. An honest accuracy drop is worth more than an inflated benchmark.",
    url: "https://aidetector.hashnode.dev/from-992-to-848-how-i-made-my-ai-detector-actually-better-by-making-it-worse",
  },
  {
    title: "I Built a Dedicated Screenshot Classifier Because My AI Detector Had an Identity Crisis",
    date: "2026-03-04",
    read: "9 min",
    summary:
      "The main model was failing on screenshots for the right reasons — camera-specific signals don't apply. Built a 15-feature specialist SVM instead of forcing one model to do both.",
    url: "https://aidetector.hashnode.dev/i-built-a-dedicated-screenshot-classifier-because-my-ai-detector-had-an-identity-crisis",
  },
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function Blog() {
  return (
    <div className="space-y-8">
      <p className="font-mono text-xs text-muted-foreground">
        Long-form notes from{" "}
        <a
          className="link-quiet"
          href="https://aidetector.hashnode.dev"
          target="_blank"
          rel="noreferrer noopener"
        >
          aidetector.hashnode.dev
        </a>
        . Build journals, not announcements.
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {POSTS.map((post) => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex flex-col rounded-sm border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-foreground"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {fmtDate(post.date)} · {post.read}
            </div>
            <h3 className="mt-4 font-serif text-xl leading-snug text-balance">
              {post.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {post.summary}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-accent-rust">
              Read on Hashnode
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
