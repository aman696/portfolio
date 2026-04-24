const items = [
  "Rust Systems",
  "Browser Engines",
  "Signal Processing",
  "Computer Vision",
  "Wavelet Transforms",
  "SVM Classifiers",
  "FastAPI",
  "Privacy Tech",
  "Android Accessibility",
  "Image Forensics",
];

export function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border bg-foreground py-4 text-background">
      <div className="marquee flex w-max gap-10 font-mono text-sm uppercase tracking-widest">
        {loop.map((label, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{label}</span>
            <span className="text-accent-rust">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
