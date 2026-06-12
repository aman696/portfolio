export function About() {
  return (
    <div className="space-y-4 text-pretty text-[15px] leading-relaxed text-foreground/85">
      <p>
        CS engineer (B.Tech, Acropolis Institute of Technology, Indore — 2025).
        I gravitate toward problems where the architecture has to be right from
        the start — the kind where you can't paper over structural mistakes with
        a UI refresh later.
      </p>
      <p>
        Two principles run through my work. Privacy and security belong in the
        architecture, not behind a settings toggle. And classical methods deserve
        a real shot before reaching for a neural net. Both are design
        constraints, not afterthoughts.
      </p>
      <p>
        I keep an honest changelog. My most-read blog post is about my detector
        dropping from 99.2% to 84.8% accuracy — because the second number is
        the one you can trust on a real Instagram screenshot. I'd rather publish
        that than a benchmark.
      </p>
      <p>
        Engineering habits: Rust 2024, MPL 2.0, CI on Linux + Windows, no{" "}
        <code className="font-mono text-[13px] text-foreground">unwrap()</code>{" "}
        in library code, every public item documented, session log per work
        session,{" "}
        <code className="font-mono text-[13px] text-foreground">cargo audit</code>{" "}
        in CI.
      </p>
    </div>
  );
}
