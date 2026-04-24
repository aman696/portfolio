export function About() {
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <div className="space-y-5 text-pretty text-lg leading-relaxed text-foreground/85 md:col-span-8">
        <p>
          CS graduate from <span className="text-foreground">Acropolis Institute of
          Technology, Indore</span> (2025). Right now I'm doing deep work on
          open-source systems software — the kind of thing where you can't paper
          over a flawed design with a UI refresh.
        </p>
        <p>
          I have a strong bias toward privacy-first architecture and{" "}
          <em className="font-serif italic text-accent-rust">classical methods</em>{" "}
          over throwing neural networks at every problem. I'm interested in browser
          internals, signal processing, and systems programming in Rust.
        </p>
        <p>
          I write at{" "}
          <a
            className="link-quiet"
            href="https://aidetector.hashnode.dev"
            target="_blank"
            rel="noreferrer noopener"
          >
            aidetector.hashnode.dev
          </a>{" "}
          about the AI detector build process honestly — including the post about
          accuracy dropping from 99.2% to 84.8%, and why that was the right call.
        </p>
      </div>

      <aside className="md:col-span-4">
        <div className="rounded-sm border border-border bg-card p-5 font-mono text-xs">
          <div className="mb-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Status
          </div>
          <Row k="Location" v="Kalyan, MH" />
          <Row k="Degree" v="B.Tech CS, 2025" />
          <Row k="Focus" v="systems / rust" />
          <Row k="Available" v="yes" accent />
        </div>
      </aside>
    </div>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border py-2 last:border-b-0">
      <span className="text-muted-foreground">{k}</span>
      <span className={accent ? "text-accent-rust" : "text-foreground"}>{v}</span>
    </div>
  );
}
