import { useEffect, useRef, useState } from "react";

/**
 * DetectorDemo — replays real runs of the 79-feature SVM.
 *
 * Every number here is an unedited score captured from an actual run of
 * `AIDetectorClassifier.predict()` (models/svm_classifier.pkl) on 2026-06-12.
 * The third preset is a genuine false positive, kept on purpose.
 */

type Verdict = "Real" | "AI-Generated";

type Method = {
  id: string;
  name: string;
  /** 0 = reads Real, 1 = reads AI */
  score: number;
  signal: string;
};

type Preset = {
  id: string;
  tab: string;
  src: string;
  alt: string;
  source: string;
  verdict: Verdict;
  truth: Verdict;
  confidence: number;
  methods: Method[];
  note?: string;
};

const PRESETS: Preset[] = [
  {
    id: "ai",
    tab: "ai image",
    src: "/demo/ai-gemini.webp",
    alt: "AI-generated image from Gemini",
    source: "data/Gemini/ai_gemini_img_001.png",
    verdict: "AI-Generated",
    truth: "AI-Generated",
    confidence: 0.956,
    methods: [
      { id: "fft",        name: "FFT spectrum",      score: 0.195, signal: "follows natural 1/f power law" },
      { id: "eigen",      name: "Eigenvalue",        score: 0.296, signal: "color/texture stats look natural" },
      { id: "meta",       name: "Metadata",          score: 0.65,  signal: "missing or suspicious EXIF" },
      { id: "noise",      name: "Noise residual",    score: 0.383, signal: "sensor-like noise present" },
      { id: "dct",        name: "DCT blocks",        score: 0.546, signal: "coefficient distribution uncertain" },
      { id: "ela",        name: "ELA",               score: 0.207, signal: "compression history looks camera-like" },
      { id: "grad",       name: "Gradient",          score: 0.22,  signal: "heavy-tailed edges, natural" },
      { id: "patch",      name: "PatchCraft",        score: 0.305, signal: "texture contrast in natural range" },
      { id: "ss",         name: "Screenshot",        score: 0.14,  signal: "not a screen recapture" },
    ],
    note: "Most individual methods read this as Real — the SVM still catches it at 95.6% from the combination. That's why there's one model over 79 features, not nine thresholds.",
  },
  {
    id: "real",
    tab: "real photo",
    src: "/demo/real-photo.webp",
    alt: "Real photograph from the COCO dataset",
    source: "data/real/coco/img_00005.jpg",
    verdict: "Real",
    truth: "Real",
    confidence: 0.99,
    methods: [
      { id: "fft",        name: "FFT spectrum",      score: 0.305, signal: "follows natural 1/f power law" },
      { id: "eigen",      name: "Eigenvalue",        score: 0.818, signal: "reads AI — overruled by ensemble" },
      { id: "meta",       name: "Metadata",          score: 0.85,  signal: "EXIF stripped (web re-encode)" },
      { id: "noise",      name: "Noise residual",    score: 0.425, signal: "sensor-like noise present" },
      { id: "dct",        name: "DCT blocks",        score: 0.7,   signal: "leans AI after re-compression" },
      { id: "ela",        name: "ELA",               score: 0.231, signal: "compression history looks camera-like" },
      { id: "grad",       name: "Gradient",          score: 0.047, signal: "strongly natural edge statistics" },
      { id: "patch",      name: "PatchCraft",        score: 1.0,   signal: "reads AI — overruled by ensemble" },
      { id: "ss",         name: "Screenshot",        score: 0.16,  signal: "not a screen recapture" },
    ],
    note: "Three methods misfire on this image (it's been web-re-encoded), but gradient and noise statistics anchor the correct verdict at 99%.",
  },
  {
    id: "fp",
    tab: "failure case",
    src: "/demo/false-positive.webp",
    alt: "Real photograph that the detector misclassifies",
    source: "data/real/coco/img_00001.jpg",
    verdict: "AI-Generated",
    truth: "Real",
    confidence: 0.849,
    methods: [
      { id: "fft",        name: "FFT spectrum",      score: 0.189, signal: "follows natural 1/f power law" },
      { id: "eigen",      name: "Eigenvalue",        score: 0.37,  signal: "color/texture stats look natural" },
      { id: "meta",       name: "Metadata",          score: 0.85,  signal: "EXIF stripped (web re-encode)" },
      { id: "noise",      name: "Noise residual",    score: 0.398, signal: "sensor-like noise present" },
      { id: "dct",        name: "DCT blocks",        score: 0.297, signal: "coefficients look natural" },
      { id: "ela",        name: "ELA",               score: 0.23,  signal: "compression history looks camera-like" },
      { id: "grad",       name: "Gradient",          score: 0.239, signal: "heavy-tailed edges, natural" },
      { id: "patch",      name: "PatchCraft",        score: 1.0,   signal: "texture contrast maxed — drives the miss" },
      { id: "ss",         name: "Screenshot",        score: 0.16,  signal: "not a screen recapture" },
    ],
    note: "Wrong, and shown on purpose. A real photo with stripped EXIF and saturated PatchCraft contrast gets called AI at 84.9%. Classical features degrade on re-encoded web images — this is the open problem the changelog's 99.2% → 84.8% correction was about.",
  },
];

const STEP_MS = 110;

export function DetectorDemo() {
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [revealed, setRevealed] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const done = revealed > preset.methods.length;

  useEffect(() => {
    setRevealed(0);
    timer.current = setInterval(() => {
      setRevealed((n) => {
        if (n > PRESETS[0].methods.length) {
          if (timer.current) clearInterval(timer.current);
          return n;
        }
        return n + 1;
      });
    }, STEP_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [presetId]);

  return (
    <div className="rounded-sm border border-border bg-card">
      {/* header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
        <div className="font-mono text-[11px] tabular text-muted-foreground">
          replay <span className="text-oxide">·</span> svm_classifier.pkl{" "}
          <span className="text-oxide">·</span> scores unedited
        </div>
        <div className="flex gap-1" role="tablist" aria-label="demo images">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === presetId}
              onClick={() => setPresetId(p.id)}
              className={[
                "rounded-sm border px-2 py-0.5 font-mono text-[11px] tabular transition-colors",
                p.id === presetId
                  ? "border-oxide text-oxide"
                  : "border-border text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {p.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-x-5 gap-y-4 p-3 sm:p-4">
        {/* image + verdict */}
        <div className="col-span-12 sm:col-span-4">
          <img
            src={preset.src}
            alt={preset.alt}
            loading="lazy"
            className="w-full rounded-sm border border-border"
          />
          <div className="mt-1.5 break-all font-mono text-[10px] tabular text-muted-foreground">
            {preset.source}
          </div>

          <div
            className={[
              "mt-3 rounded-sm border px-3 py-2 transition-opacity duration-300",
              done ? "opacity-100" : "opacity-0",
            ].join(" ")}
            aria-hidden={!done}
          >
            <div className="label">verdict</div>
            <div className="mt-0.5 flex items-baseline gap-2 font-mono text-[13px] tabular">
              <span
                className={
                  preset.verdict === preset.truth ? "text-foreground" : "text-destructive"
                }
              >
                {preset.verdict}
              </span>
              <span className="text-muted-foreground">
                {(preset.confidence * 100).toFixed(1)}%
              </span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] tabular text-muted-foreground">
              ground truth: {preset.truth}{" "}
              {preset.verdict === preset.truth ? "· correct" : "· wrong"}
            </div>
          </div>
        </div>

        {/* analyzer scoreboard */}
        <div className="col-span-12 sm:col-span-8">
          <div className="mb-2 flex justify-between font-mono text-[10px] tabular text-muted-foreground">
            <span>0 — reads real</span>
            <span>reads ai — 1</span>
          </div>
          <ol className="space-y-1.5">
            {preset.methods.map((m, i) => {
              const shown = i < revealed;
              return (
                <li key={m.id} className="grid grid-cols-[92px_1fr] items-center gap-2 sm:grid-cols-[110px_1fr_minmax(0,180px)]">
                  <span className="font-mono text-[11px] tabular text-foreground/85">
                    {m.name}
                  </span>
                  <span className="relative h-[7px] overflow-hidden rounded-sm bg-muted">
                    <span
                      className="absolute inset-y-0 left-0 rounded-sm transition-[width] duration-500 ease-out"
                      style={{
                        width: shown ? `${m.score * 100}%` : "0%",
                        background:
                          m.score >= 0.6
                            ? "var(--oxide)"
                            : m.score > 0.45
                              ? "var(--warn)"
                              : "var(--ok)",
                      }}
                    />
                    <span
                      className="absolute inset-y-0 w-px bg-border"
                      style={{ left: "50%" }}
                      aria-hidden
                    />
                  </span>
                  <span className="hidden truncate font-mono text-[10px] tabular text-muted-foreground sm:block">
                    {shown ? `${m.score.toFixed(3)} · ${m.signal}` : "…"}
                  </span>
                </li>
              );
            })}
          </ol>

          {preset.note ? (
            <p
              className={[
                "mt-3 max-w-prose text-pretty text-[13px] leading-relaxed text-muted-foreground transition-opacity duration-300",
                done ? "opacity-100" : "opacity-0",
              ].join(" ")}
            >
              {preset.note}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
