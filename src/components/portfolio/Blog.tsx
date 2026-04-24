import { ArrowUpRight } from "lucide-react";
import { Note } from "./Section";

type Post = {
  ref: string;
  title: string;
  date: string;     // pre-formatted, server-safe
  read: string;
  blurb: string;
  url: string;
};

const POSTS: Post[] = [
  {
    ref: "W-03",
    title:
      "I Built a Dedicated Screenshot Classifier Because My AI Detector Had an Identity Crisis",
    date: "Mar 04, 2026",
    read: "9 min",
    blurb:
      "The main 79-feature model was failing on screenshots for the right reasons — camera-specific signals don't apply. So I trained a separate 15-feature SVM on screenshots only. 96.6% on AI screenshots.",
    url: "https://aidetector.hashnode.dev/ai_image_detector_blog_3",
  },
  {
    ref: "W-02",
    title:
      "From 99.2% to 84.8%: How I made my AI detector actually better by making it worse",
    date: "Feb 27, 2026",
    read: "6 min",
    blurb:
      "First training run hit 99.2% accuracy. It felt great for a day. Then I tested on real Instagram screenshots. Fixed the JPEG augmentation, lost 15 accuracy points, gained a tool you can trust.",
    url: "https://aidetector.hashnode.dev/ai_image_detector_blog_2",
  },
  {
    ref: "W-01",
    title:
      "Can We Detect AI Images Without Deep Learning? My Journey Building a Tool in Python",
    date: "Feb 15, 2026",
    read: "4 min",
    blurb:
      "No transformers. No fine-tuning. Just FFT, eigenvalues, EXIF, sensor noise, and an SVM. The premise of the project and why the whole thing avoids a neural backbone.",
    url: "https://aidetector.hashnode.dev/ai_image_detector_blog_1",
  },
];

export function Blog() {
  return (
    <div>
      <p className="mb-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
        Build journals from{" "}
        <a
          className="link"
          href="https://aidetector.hashnode.dev"
          target="_blank"
          rel="noreferrer noopener"
        >
          aidetector.hashnode.dev
        </a>
        . Notes on what broke, what I traded, and what I'd do again.
      </p>

      <ol className="divide-y divide-border border-y border-border">
        {POSTS.map((p) => (
          <li key={p.url}>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 py-6 transition-colors hover:bg-muted/40"
            >
              <div className="col-span-12 md:col-span-2">
                <div className="font-mono text-[11px] tabular text-oxide">{p.ref}</div>
                <div className="font-mono text-[11px] tabular text-muted-foreground">
                  {p.date} · {p.read}
                </div>
              </div>
              <div className="col-span-12 md:col-span-9">
                <h3 className="text-pretty text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-oxide">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                  {p.blurb}
                </p>
              </div>
              <div className="col-span-12 flex items-center justify-end md:col-span-1">
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-oxide"
                />
              </div>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function BlogSide() {
  return (
    <>
      <Note k="posts"  v="3 published" />
      <Note k="topic"  v="ai forensics" />
      <Note k="venue"  v="hashnode" />
      <div className="my-2 rule-h" />
      <Note k="rss"    v={<a className="link" href="https://aidetector.hashnode.dev/rss.xml" target="_blank" rel="noreferrer noopener">feed</a>} />
    </>
  );
}
