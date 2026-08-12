import { useEffect, useRef, useState } from "react";

/**
 * DetectorDemo — replays real runs of the unified v2 detector.
 *
 * Every number here is an unedited result captured from an actual run of
 * UnifiedDetector.predict() (models/unified_v2.pkl: 85 classical features +
 * 768-dim frozen DINOv2 embedding + 2 RIGID drift dims → calibrated SVM) on
 * 2026-06-19. The bars are the ten classical per-analyzer signals; the verdict
 * is the unified model's calibrated probability, which can and does overrule
 * the classical signals. The third preset is a genuine miss on a held-out
 * Flux image — the model's documented rectified-flow blind spot.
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
  /** calibrated P(AI) from the unified model, 0..1 */
  probAi: number;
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
    probAi: 0.9992,
    methods: [
      { id: "fft",    name: "FFT spectrum",   score: 0.43,  signal: "spectrum partly off natural 1/f" },
      { id: "eigen",  name: "Eigenvalue",     score: 0.472, signal: "color/texture stats borderline" },
      { id: "meta",   name: "Metadata",       score: 0.65,  signal: "missing / suspicious EXIF" },
      { id: "noise",  name: "Noise residual", score: 0.383, signal: "sensor-like noise present" },
      { id: "dct",    name: "DCT blocks",     score: 0.546, signal: "coefficient distribution uncertain" },
      { id: "ela",    name: "ELA",            score: 0.207, signal: "compression looks camera-like" },
      { id: "grad",   name: "Gradient",       score: 0.22,  signal: "heavy-tailed edges, natural" },
      { id: "patch",  name: "PatchCraft",     score: 0.8,   signal: "texture contrast elevated" },
      { id: "npr",    name: "NPR upsampling", score: 0.765, signal: "up-sampling residue present" },
      { id: "ss",     name: "Screenshot",     score: 0.14,  signal: "not a screen recapture" },
    ],
    note: "The classical signals are mixed, but the DINOv2 embedding is decisive: the unified model lands at 99.9% AI. One calibrated probability over 855 dimensions, not ten thresholds.",
  },
  {
    id: "real",
    tab: "real photo",
    src: "/demo/real-photo.webp",
    alt: "Real photograph from the COCO dataset",
    source: "data/real/coco/img_00005.jpg",
    verdict: "Real",
    truth: "Real",
    probAi: 0.0234,
    methods: [
      { id: "fft",    name: "FFT spectrum",   score: 0.182, signal: "follows natural 1/f power law" },
      { id: "eigen",  name: "Eigenvalue",     score: 0.91,  signal: "reads AI — overruled by model" },
      { id: "meta",   name: "Metadata",       score: 0.85,  signal: "EXIF stripped (web re-encode)" },
      { id: "noise",  name: "Noise residual", score: 0.425, signal: "sensor-like noise present" },
      { id: "dct",    name: "DCT blocks",     score: 0.7,   signal: "leans AI after re-compression" },
      { id: "ela",    name: "ELA",            score: 0.231, signal: "compression looks camera-like" },
      { id: "grad",   name: "Gradient",       score: 0.047, signal: "strongly natural edges" },
      { id: "patch",  name: "PatchCraft",     score: 0.747, signal: "reads AI — overruled by model" },
      { id: "npr",    name: "NPR upsampling", score: 0.696, signal: "reads AI — overruled by model" },
      { id: "ss",     name: "Screenshot",     score: 0.16,  signal: "not a screen recapture" },
    ],
    note: "Four classical analyzers misfire on this web-re-encoded photo, but the embedding anchors the correct verdict: Real at 2.3% AI. The v1 SVM called this same image AI — the embedding is what fixed it.",
  },
  {
    id: "flux",
    tab: "failure case",
    src: "/demo/flux-miss.webp",
    alt: "Held-out Flux image the detector misclassifies",
    source: "data/mixed/flux_1/img_02319.jpg",
    verdict: "Real",
    truth: "AI-Generated",
    probAi: 0.2851,
    methods: [
      { id: "fft",    name: "FFT spectrum",   score: 0.994, signal: "screams AI — ignored by model" },
      { id: "eigen",  name: "Eigenvalue",     score: 0.459, signal: "color/texture borderline" },
      { id: "meta",   name: "Metadata",       score: 0.85,  signal: "missing / suspicious EXIF" },
      { id: "noise",  name: "Noise residual", score: 0.642, signal: "leans AI" },
      { id: "dct",    name: "DCT blocks",     score: 0.7,   signal: "leans AI" },
      { id: "ela",    name: "ELA",            score: 0.206, signal: "compression looks camera-like" },
      { id: "grad",   name: "Gradient",       score: 0.462, signal: "borderline edges" },
      { id: "patch",  name: "PatchCraft",     score: 0.974, signal: "screams AI — ignored by model" },
      { id: "npr",    name: "NPR upsampling", score: 0.952, signal: "screams AI — ignored by model" },
      { id: "ss",     name: "Screenshot",     score: 0.149, signal: "not a screen recapture" },
    ],
    note: "Wrong, and shown on purpose. This is a held-out Flux image: three classical analyzers scream AI (FFT 0.99, NPR 0.95, PatchCraft 0.97), but the DINOv2 embedding carries a diffusion-era bias that pulls rectified-flow generators toward 'real' — so the model calls it Real at 28.5%. This exact blind spot is disclosed as an unmet acceptance gate in the model card.",
  },
];

const STEP_MS = 100;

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
          replay <span className="text-oxide">·</span> unified_v2.pkl{" "}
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
                P(AI) {(preset.probAi * 100).toFixed(1)}%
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
            <span>classical signals · 0 — reads real</span>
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

      {/* honest footer: the verdict is the model's, not the bars' */}
      <div className="border-t border-border px-3 py-2 font-mono text-[10px] tabular text-muted-foreground">
        bars are the 10 classical analyzers · verdict is the unified model
        (classical + DINOv2 + RIGID) · captured from unified_v2.pkl, unedited
      </div>
    </div>
  );
}
