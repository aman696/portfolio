import { Note } from "./Section";

export function About() {
  return (
    <div className="space-y-6 text-pretty text-[15px] leading-relaxed text-foreground/85">
      <p>
        I'm a CS engineer (B.Tech, Acropolis Institute of Technology, Indore — 2025).
        I work on systems software where the design has to be right because you
        can't paper over a flawed architecture with a UI refresh later.
      </p>
      <p>
        Two threads run through everything I build. First — privacy and security
        belong in the architecture, not in a settings toggle. In Ferrum every
        socket call funnels through a single <code className="font-mono text-[13px] text-foreground">NetworkContext</code>;
        no other crate is allowed to touch the network, so there is no path for
        a bug or a contributor to bypass policy. Second — classical methods
        deserve a real shot before the neural net comes out. The AI image
        detector ships with nine analyzers from published forensics papers and
        an SVM on top, no transformer in sight.
      </p>
      <p>
        I keep an honest changelog. The blog post about my detector dropping
        from 99.2% accuracy to 84.8% is the most-read thing I've written —
        because the second number is the one you can trust on a real Instagram
        screenshot. I'd rather publish that than a benchmark.
      </p>
      <p>
        Outside of code: Rust 2024, MPL 2.0 on Ferrum, CI on Linux + Windows,
        no <code className="font-mono text-[13px] text-foreground">unwrap()</code>{" "}
        in library code, every public item documented, session log per work
        session, <code className="font-mono text-[13px] text-foreground">cargo audit</code>{" "}
        in CI. The discipline is the project.
      </p>
    </div>
  );
}

export function AboutSide() {
  return (
    <>
      <Note k="based"  v="Kalyan, MH" />
      <Note k="degree" v="B.Tech CS · 2025" />
      <Note k="reads"  v="papers, source" />
      <Note k="avoids" v="hype, fluff" />
      <div className="my-2 rule-h" />
      <Note k="github"  v={<a className="link" href="https://github.com/aman696" target="_blank" rel="noreferrer noopener">aman696</a>} />
      <Note k="hashnode" v={<a className="link" href="https://hashnode.com/@PrivacyAman" target="_blank" rel="noreferrer noopener">@PrivacyAman</a>} />
    </>
  );
}
