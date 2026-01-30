"use client";

import { useCallback, useMemo, useState } from "react";

type TestResult = {
  samples: number[];
  medianMs: number;
  startedAt: string;
  finishedAt: string;
  error?: string;
};

type SiteTarget = {
  id: string;
  label: string;
  url: string;
  displayHost: string;
};

const SITES: SiteTarget[] = [
  {
    id: "okx-web3",
    label: "OKX Web3",
    url: "https://web3.okx.com/cdn/assets/okfe/invest/common/9013.b60a8a7a.js",
    displayHost: "web3.okx.com"
  },
  {
    id: "gmgn",
    label: "GMGN",
    url: "https://gmgn.ai/_next/static/chunks/pages/trend/_code_-370c3e4f126ad6be.js",
    displayHost: "gmgn.ai"
  },
  {
    id: "axiom",
    label: "Axiom",
    url: "https://axiom.trade/_next/static/chunks/eb128cdc8c8c2fb1.js",
    displayHost: "axiom.trade"
  }
];

const RUNS = 5;

function median(values: number[]): number {
  if (values.length === 0) return NaN;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function formatMs(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return `${Math.round(value)} ms`;
}

async function measureSiteRtt(target: SiteTarget): Promise<TestResult> {
  const startedAt = new Date().toISOString();
  const samples: number[] = [];

  for (let i = 0; i < RUNS; i += 1) {
    const url = `${target.url}?ts=${Date.now()}-${i}`;
    const start = performance.now();
    await fetch(url, { mode: "no-cors", cache: "no-store" });
    const end = performance.now();
    samples.push(end - start);
  }

  const finishedAt = new Date().toISOString();
  return { samples, medianMs: median(samples), startedAt, finishedAt };
}

export default function SpeedtestPage() {
  const [status, setStatus] = useState<"idle" | "running" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, TestResult>>({});

  const handleRun = useCallback(async () => {
    setStatus("running");
    setError(null);
    setResults({});
    try {
      const nextResults: Record<string, TestResult> = {};
      for (const site of SITES) {
        try {
          nextResults[site.id] = await measureSiteRtt(site);
        } catch (err) {
          const message = err instanceof Error ? err.message : "请求失败，请稍后再试";
          nextResults[site.id] = {
            samples: [],
            medianMs: NaN,
            startedAt: new Date().toISOString(),
            finishedAt: new Date().toISOString(),
            error: message
          };
        }
        setResults({ ...nextResults });
      }
      setStatus("idle");
    } catch (err) {
      const message = err instanceof Error ? err.message : "请求失败，请稍后再试";
      setError(message);
      setStatus("error");
    }
  }, []);

  const summary = useMemo(() => {
    const placeholderSamples = Array.from({ length: RUNS }, () => "— ms").join(" / ");
    return SITES.map((site) => {
      const result = results[site.id];
      return {
        id: site.id,
        label: site.label,
        displayHost: site.displayHost,
        median: result ? formatMs(result.medianMs) : "—",
        samples: result
          ? result.samples.map((value) => `${Math.round(value)} ms`).join(" / ")
          : placeholderSamples,
        error: result?.error ?? null,
        finishedAt: result?.finishedAt ?? null,
        hasResult: Boolean(result)
      };
    });
  }, [results]);

  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-stretch">
      <section className="h-full rounded-3xl border border-black/10 bg-black/[0.03] p-6 shadow-[0_10px_35px_rgba(0,0,0,0.18)] backdrop-blur dark:border-white/[0.10] dark:bg-white/[0.04] dark:shadow-[0_10px_35px_rgba(0,0,0,0.35)]">
        <div className="text-xs text-black/60 dark:text-white/60">Network</div>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-black/90 dark:text-white/90">
          Speed Test
        </h1>
        <div className="mt-3 text-sm leading-7 text-black/70 dark:text-white/70">
          Speed test is embedded from Cloudflare. If the site blocks iframe, it may not render.
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-black/10 bg-black/[0.03] dark:border-white/[0.12] dark:bg-white/[0.04]">
          <iframe
            title="Cloudflare Speed Test"
            src="https://speed.cloudflare.com/"
            className="h-[620px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          />
        </div>
      </section>

      <div className="flex h-full flex-col gap-5">
        <section className="min-h-[150px] rounded-3xl border border-black/10 bg-black/[0.02] p-6 shadow-[0_10px_35px_rgba(0,0,0,0.14)] backdrop-blur dark:border-white/[0.10] dark:bg-white/[0.03] dark:shadow-[0_10px_35px_rgba(0,0,0,0.35)]">
          <div className="text-sm font-semibold text-black/90 dark:text-white/90">Site Latency</div>
          <div className="mt-3 text-sm text-black/70 dark:text-white/70">
            Click start to run 5 RTT samples per site using browser fetch timing.
          </div>
          <div className="mt-4 flex flex-col gap-[19px]">
            <div className="text-xs text-black/60 dark:text-white/60">
              Targets: {SITES.map((site) => site.displayHost).join(" / ")}
            </div>
            <button
              type="button"
              onClick={handleRun}
              disabled={status === "running"}
              className="rounded-full border border-black/10 bg-black/[0.06] px-4 py-2 text-sm text-black/80 transition hover:bg-black/[0.10] disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/[0.12] dark:bg-white/[0.08] dark:text-white/80 dark:hover:bg-white/[0.12]"
            >
              {status === "running" ? "Running..." : "Start Test"}
            </button>
          </div>
        </section>

        <section className="flex flex-1 flex-col rounded-3xl border border-black/10 bg-black/[0.02] p-6 shadow-[0_10px_35px_rgba(0,0,0,0.14)] backdrop-blur dark:border-white/[0.10] dark:bg-white/[0.03] dark:shadow-[0_10px_35px_rgba(0,0,0,0.35)]">
          <div className="flex items-center gap-2 text-sm font-semibold text-black/90 dark:text-white/90">
            <span>Results</span>
            <span className="text-xs font-normal text-black/60 dark:text-white/60">
              {status === "running" && "Testing..."}
            </span>
          </div>
          {error && <div className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</div>}
          <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
            {summary.map((item) => (
              <div
                key={item.id}
                className="min-h-[140px] rounded-2xl border border-black/10 bg-black/[0.04] p-4 text-sm text-black/80 dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-white/80"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold">{item.label}</div>
                  <div className="text-xs text-black/50 dark:text-white/50">{item.displayHost}</div>
                </div>
                {item.error && <div className="mt-2 text-sm text-red-600 dark:text-red-400">{item.error}</div>}
                <>
                  <div className="mt-2 flex items-baseline justify-between text-xs text-black/60 dark:text-white/60">
                    <span>Median RTT</span>
                    <span className="min-h-[16px]">
                      {item.finishedAt ? `Tested at: ${new Date(item.finishedAt).toLocaleString()}` : ""}
                    </span>
                  </div>
                  <div className="mt-1 min-h-[24px] text-lg font-semibold">
                    {item.hasResult ? item.median : ""}
                  </div>
                  <div className="mt-2 text-xs text-black/60 dark:text-white/60">5 Samples</div>
                  <div className="mt-1 min-h-[20px] text-sm">{item.hasResult ? item.samples : ""}</div>
                </>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
