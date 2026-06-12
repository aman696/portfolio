import { useEffect, useRef, useState } from "react";

/**
 * FerrumTrace — animated walk through the real fetch pipeline in
 * crates/net (parse_url → HSTS → DoH resolve → SSRF gate → TCP → TLS →
 * read with caps). Step order, gate names, and error strings mirror
 * client.rs / url.rs / dns.rs.
 */

type StepState = "pass" | "fail" | "info";

type Step = {
  gate: string;
  detail: string;
  state: StepState;
};

type Scenario = {
  id: string;
  cmd: string;
  steps: Step[];
  outcome: { ok: boolean; line: string };
};

const SCENARIOS: Scenario[] = [
  {
    id: "ok",
    cmd: "ferrum fetch https://google.com/",
    steps: [
      { gate: "parse_url",   detail: "scheme https · no userinfo · fragment stripped", state: "pass" },
      { gate: "hsts",        detail: "host not in HSTS store · scheme already https", state: "info" },
      { gate: "dns (DoH)",   detail: "1.1.1.1 over HTTPS → 172.217.24.14 · system DNS never touched", state: "pass" },
      { gate: "ssrf gate",   detail: "public IP · not RFC 1918 / CGNAT / loopback / mapped-v6", state: "pass" },
      { gate: "tcp",         detail: "connect 172.217.24.14:443 · 10 s timeout · TCP_NODELAY", state: "pass" },
      { gate: "tls (rustls)", detail: "TLS 1.3 handshake · SNI google.com · no OpenSSL", state: "pass" },
      { gate: "read",        detail: "82,591 bytes · within 50 MB cap · 30 s timeout", state: "pass" },
      { gate: "html5ever",   detail: "tokenized into bumpalo-arena DOM · <title> Google", state: "pass" },
    ],
    outcome: {
      ok: true,
      line: "200 OK — [ferrum] Received 82591 bytes · DOM tree printed (real run, 2026-06-12)",
    },
  },
  {
    id: "ssrf",
    cmd: "ferrum fetch https://192.168.1.1/admin",
    steps: [
      { gate: "parse_url",   detail: "scheme https · host is IPv4 literal", state: "pass" },
      { gate: "hsts",        detail: "scheme already https", state: "info" },
      { gate: "dns (DoH)",   detail: "literal IP — no lookup needed", state: "info" },
      { gate: "ssrf gate",   detail: "192.168.0.0/16 is RFC 1918 private space", state: "fail" },
    ],
    outcome: {
      ok: false,
      line: 'FetchError::Dns("DNS resolved to private/reserved IP address — possible SSRF")',
    },
  },
  {
    id: "userinfo",
    cmd: "ferrum fetch https://bank.com@evil.com/login",
    steps: [
      { gate: "parse_url",   detail: "userinfo detected — looks like bank.com, routes to evil.com", state: "fail" },
    ],
    outcome: {
      ok: false,
      line: 'UrlError::UserInfoNotAllowed — rejected before any network I/O',
    },
  },
  {
    id: "downgrade",
    cmd: "ferrum fetch https://site.test/  → 301 Location: http://site.test/steal",
    steps: [
      { gate: "parse_url",   detail: "initial request validates clean", state: "pass" },
      { gate: "dns (DoH)",   detail: "resolves to public IP", state: "pass" },
      { gate: "tls (rustls)", detail: "handshake ok · response is 301 redirect", state: "pass" },
      { gate: "redirect",    detail: "Location is http:// — HTTPS → HTTP downgrade", state: "fail" },
    ],
    outcome: {
      ok: false,
      line: 'FetchError::Protocol("redirect from HTTPS to HTTP is not allowed")',
    },
  },
];

const STEP_MS = 340;

export function FerrumTrace() {
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const [shown, setShown] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  // +1 step for the outcome line
  const total = scenario.steps.length + 1;
  const done = shown >= total;

  useEffect(() => {
    setShown(0);
    const max = (SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]).steps.length + 1;
    timer.current = setInterval(() => {
      setShown((n) => {
        if (n >= max) {
          if (timer.current) clearInterval(timer.current);
          return n;
        }
        return n + 1;
      });
    }, STEP_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [scenarioId]);

  return (
    <div className="rounded-sm border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
        <div className="font-mono text-[11px] tabular text-muted-foreground">
          request trace <span className="text-oxide">·</span> crates/net pipeline
        </div>
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="trace scenarios">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === scenarioId}
              onClick={() => setScenarioId(s.id)}
              className={[
                "rounded-sm border px-2 py-0.5 font-mono text-[11px] tabular transition-colors",
                s.id === scenarioId
                  ? "border-oxide text-oxide"
                  : "border-border text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {s.id}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 font-mono text-[12px] tabular sm:p-4">
        <div className="text-foreground">
          <span className="text-muted-foreground">$</span> {scenario.cmd}
          {!done ? <span className="caret text-oxide">▍</span> : null}
        </div>

        <ol className="mt-3 space-y-1.5">
          {scenario.steps.map((step, i) => {
            const visible = i < shown;
            return (
              <li
                key={step.gate}
                className={[
                  "grid grid-cols-[16px_110px_1fr] items-baseline gap-2 transition-opacity duration-200",
                  visible ? "opacity-100" : "opacity-0",
                ].join(" ")}
                aria-hidden={!visible}
              >
                <span
                  className={
                    step.state === "fail"
                      ? "text-destructive"
                      : step.state === "info"
                        ? "text-muted-foreground"
                        : "text-[var(--ok)]"
                  }
                  aria-hidden
                >
                  {step.state === "fail" ? "✗" : step.state === "info" ? "·" : "✓"}
                </span>
                <span className="text-foreground">{step.gate}</span>
                <span className="text-muted-foreground">{step.detail}</span>
              </li>
            );
          })}
        </ol>

        <div
          className={[
            "mt-3 border-t border-border pt-2.5 transition-opacity duration-300",
            done ? "opacity-100" : "opacity-0",
          ].join(" ")}
          aria-hidden={!done}
        >
          <span className={scenario.outcome.ok ? "text-[var(--ok)]" : "text-destructive"}>
            {scenario.outcome.ok ? "→ " : "✗ "}
          </span>
          <span className="break-all text-foreground/90">{scenario.outcome.line}</span>
        </div>
      </div>

      <div className="border-t border-border px-3 py-2 font-mono text-[10px] tabular text-muted-foreground">
        gate order and error strings are verbatim from client.rs · url.rs · dns.rs
      </div>
    </div>
  );
}
