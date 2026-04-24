export function About() {
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_220px]">
      <div className="space-y-4 text-foreground/90 leading-relaxed font-sans text-[15px] max-w-2xl">
        <p>
          CS graduate (Acropolis Institute of Technology, Indore — 2025). Right now I'm doing
          deep work building open-source systems software.
        </p>
        <p>
          I have a strong bias toward privacy-first architecture and classical methods over
          throwing neural networks at every problem. I'm interested in browser internals, signal
          processing, and systems programming in Rust.
        </p>
        <p>
          I write at{" "}
          <a className="link-quiet" href="https://aidetector.hashnode.dev" target="_blank" rel="noreferrer noopener">
            aidetector.hashnode.dev
          </a>{" "}
          about the AI detector build process honestly — including the post about accuracy
          dropping from 99.2% to 84.8% and why that was the right call.
        </p>
      </div>

      <aside className="panel p-4 text-xs space-y-2 h-fit">
        <div className="comment">// status</div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">location</span>
          <span className="string">"Kalyan, MH"</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">degree</span>
          <span className="string">"B.Tech CS, 2025"</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">focus</span>
          <span className="string">"systems / rust"</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">available</span>
          <span className="text-accent">true</span>
        </div>
      </aside>
    </div>
  );
}
