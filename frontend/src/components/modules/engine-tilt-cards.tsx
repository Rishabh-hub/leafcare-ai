"use client";

import { useState, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface EngineSpec {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  href: string;
  phase: string;
  image: string;
  imagePosition: string;
}

const CORE_ENGINES: EngineSpec[] = [
  {
    id: "plant-autopsy",
    tag: "[ 01 · Plant Autopsy ]",
    title: "Verified leaf disease diagnosis",
    subtitle:
      "Pretrained PyTorch classification restricted strictly to verified Indian crops, returning an honest unsupported status outside scope.",
    href: "/plant-autopsy",
    phase: "Phase 3",
    image:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82",
    imagePosition: "22% 70%",
  },
  {
    id: "sentinel",
    tag: "[ 02 · Sentinel ]",
    title: "India-wide weather risk monitoring",
    subtitle:
      "Live Open-Meteo humidity, rainfall, and canopy risk tracking rendered across Leaflet district maps and Recharts timelines.",
    href: "/sentinel",
    phase: "Phase 4",
    image:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025545_b003e5cc-e68f-4fee-b686-c217a5d81eea.png&w=1400&q=82",
    imagePosition: "50% 50%",
  },
  {
    id: "cropshield",
    tag: "[ 03 · CropShield ]",
    title: "Explainable intervention planning",
    subtitle:
      "Side-by-side comparison of cultural, biological, and chemical responses grounded in verified agronomy and safety intervals.",
    href: "/cropshield",
    phase: "Phase 4",
    image:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82",
    imagePosition: "68% 32%",
  },
];

function TiltEngineCard({ engine }: { engine: EngineSpec }) {
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateY(0deg) rotateX(0deg)"
  );

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(1000px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`
    );
  };

  const resetTransform = () => {
    setTransform("perspective(1000px) rotateY(0deg) rotateX(0deg)");
  };

  return (
    <Link
      href={engine.href}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTransform}
      style={{ transform }}
      className="group relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#1b3122] p-5 text-[#f6f7f4] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_24px_48px_-20px_rgba(16,41,26,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f35c] motion-reduce:transform-none!"
    >
      {/* Background visual layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-no-repeat transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.07] motion-reduce:transition-none"
        style={{
          backgroundImage: `url(${engine.image})`,
          backgroundPosition: engine.imagePosition,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,25,15,0.58)_0%,rgba(10,25,15,0.18)_42%,rgba(10,25,15,0.86)_100%)]"
      />

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#f6f7f4]/90">
          {engine.tag}
        </span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c6f35c] text-[#10291a] transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 space-y-2">
        <span className="inline-block rounded border border-[#c6f35c]/30 bg-[#10291a]/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c6f35c] backdrop-blur-xs">
          Scheduled · {engine.phase}
        </span>
        <h3 className="text-[22px] font-medium leading-[1.08] tracking-[-0.03em] text-[#f6f7f4]">
          {engine.title}
        </h3>
        <p className="text-[13px] leading-relaxed text-[#f6f7f4]/80">
          {engine.subtitle}
        </p>
      </div>
    </Link>
  );
}

/** Three Core Intelligence Engine showcase cards inspired by MotionSites Moss Island. */
export function EngineTiltCards() {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="lime-chip">Core Engines</span>
          <h2 className="mt-2 text-xl font-medium tracking-[-0.03em] text-foreground sm:text-2xl">
            Three modular intelligence pillars
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          03 Engines · Placeholder routes active
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {CORE_ENGINES.map((engine) => (
          <TiltEngineCard key={engine.id} engine={engine} />
        ))}
      </div>
    </section>
  );
}
