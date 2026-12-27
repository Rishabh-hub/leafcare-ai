"use client";

import { useState } from "react";
import Link from "next/link";
import { LeafCarePillCta } from "@/components/ui/leafcare-pill-cta";

const AGRITECH_HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204103_f607742e-09da-4cf5-bb06-4e67b0a531de.mp4";

const AGRITECH_HERO_STILL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82";

const GRAIN_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")";

/**
 * MotionSites-inspired inset cinema hero for LeafCare AI.
 * Immediate dark-green canvas prevents flash; video fades in cleanly on load.
 */
export function HeroShowcase() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section
      aria-label="LeafCare AI Platform Overview"
      className="relative overflow-hidden rounded-[24px] bg-[#10291a] text-[#f6f7f4] shadow-[0_24px_60px_-24px_rgba(16,41,26,0.45)]"
    >
      {/* Fallback botanical still & ambient field video */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={AGRITECH_HERO_STILL}
          alt="Field environmental sensor mast overlooking lush green terrain"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <video
          src={AGRITECH_HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoReady(true)}
          aria-hidden="true"
          className={`motion-reduce:hidden absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-80" : "opacity-0"
          }`}
        />
        {/* Scrim protecting display headline & mono HUD contrast */}
        <div
          className="absolute inset-0 bg-[linear-gradient(110deg,rgba(16,41,26,0.88)_0%,rgba(16,41,26,0.68)_52%,rgba(16,41,26,0.38)_100%)]"
          aria-hidden="true"
        />
        {/* Subtle film grain unifying video and UI */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
          style={{ backgroundImage: GRAIN_URL }}
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 flex min-h-[400px] flex-col justify-between gap-10 p-6 sm:p-10 lg:p-12">
        {/* Top row: micro-label + corner-tick telemetry HUD */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="lime-chip">Plant Intelligence</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f6f7f4]/75">
              [ 01 / Phase 1 Foundation ]
            </span>
          </div>

          <div className="relative hidden rounded-sm border border-[#f6f7f4]/25 bg-[#10291a]/45 px-3.5 py-2 backdrop-blur-md sm:block">
            <p className="font-mono text-[10.5px] leading-relaxed tracking-[0.14em] text-[#f6f7f4]/90 uppercase">
              GEO · INDIA (20.5937° N, 78.9629° E)
              <br />
              TELEMETRY · OPEN-METEO · NO MOCK DATA
            </p>
          </div>
        </div>

        {/* Main headline + concise value statement + CTA */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="max-w-2xl text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#f6f7f4] text-balance">
              Measure &amp; protect India&apos;s{" "}
              <span className="text-[#c6f35c]">living crops</span> with honest AI.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#f6f7f4]/80 sm:text-[15.5px]">
              Modular crop health architecture separating Next.js presentation,
              Supabase agronomic memory, and verified PyTorch inference — built
              to never fabricate predictions or weather signals.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="border-l-2 border-[#c6f35c] pl-3.5 text-left lg:text-right lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-3.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#c6f35c]">
                Core Architecture Ready
              </p>
              <p className="mt-1 text-xs text-[#f6f7f4]/75">
                3 Intelligence Engines · 4 Supporting Systems
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <LeafCarePillCta href="/plant-autopsy" label="Open Plant Autopsy" />
              <Link
                href="/sentinel"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f6f7f4]/25 bg-[#f6f7f4]/10 px-4 py-2.5 text-xs font-medium text-[#f6f7f4] backdrop-blur-md transition-colors hover:bg-[#f6f7f4]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f35c]"
              >
                Explore Sentinel
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
