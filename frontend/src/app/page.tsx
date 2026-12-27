import Link from "next/link";
import { ArrowRight, Layers, Server, Shield } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import StatusMark from "@/components/StatusMark";
import { EngineTiltCards } from "@/components/modules/engine-tilt-cards";
import { HeroShowcase } from "@/components/modules/hero-showcase";
import { NAV_ITEMS } from "@/config/navigation";
import { Badge } from "@/components/ui/badge";

/** Redesigned Dashboard combining MotionSites Moss Island craft, React Bits, and Uiverse CTA. */
export default function DashboardPage() {
  const supportingSystems = NAV_ITEMS.filter(
    (item) => item.group === "Supporting Systems"
  );

  return (
    <div className="space-y-10">
      <HeroShowcase />

      {/* Architecture Layers Status Strip */}
      <section className="grid gap-4 sm:grid-cols-3">
        <SpotlightCard
          theme="light"
          spotlightColor="#4f8a12"
          intensity={0.14}
          borderGlow={0.45}
          className="rounded-[20px] border border-border bg-white p-5"
        >
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                <Layers className="h-3.5 w-3.5 text-[#4f8a12]" />
                <span>Frontend App</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-foreground">
                Next.js + TypeScript + Tailwind
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                8 routes scaffolded with Recharts &amp; Leaflet ready.
              </p>
            </div>
            <StatusMark status="done" size={18} doneColor="#4f8a12" />
          </div>
        </SpotlightCard>

        <SpotlightCard
          theme="light"
          spotlightColor="#4f8a12"
          intensity={0.14}
          borderGlow={0.45}
          className="rounded-[20px] border border-border bg-white p-5"
        >
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                <Server className="h-3.5 w-3.5 text-[#4f8a12]" />
                <span>ML Inference Service</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-foreground">
                Python FastAPI + Uvicorn
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                /health active; pretrained PyTorch models deferred to Phase 3.
              </p>
            </div>
            <StatusMark status="done" size={18} doneColor="#4f8a12" />
          </div>
        </SpotlightCard>

        <SpotlightCard
          theme="light"
          spotlightColor="#10291a"
          intensity={0.12}
          borderGlow={0.35}
          className="rounded-[20px] border border-border bg-paper p-5"
        >
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                <Shield className="h-3.5 w-3.5 text-[#4f8a12]" />
                <span>Database &amp; Auth</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-foreground">
                Supabase PostgreSQL
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Schema design and RLS policies scheduled for Phase 2.
              </p>
            </div>
            <StatusMark status="pending" size={18} color="#4f8a12" />
          </div>
        </SpotlightCard>
      </section>

      <EngineTiltCards />

      {/* Supporting Systems */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="lime-chip">Supporting Systems</span>
            <h2 className="mt-2 text-xl font-medium tracking-[-0.03em] text-foreground sm:text-2xl">
              Agronomic memory, guidance &amp; alerts
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            04 Systems · Modular routes
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supportingSystems.map((sys, idx) => {
            const Icon = sys.icon;
            return (
              <SpotlightCard
                key={sys.href}
                theme="light"
                spotlightColor="#4f8a12"
                intensity={0.14}
                borderGlow={0.5}
                grain={0.08}
                className="flex flex-col justify-between rounded-[20px] border border-border bg-white p-5"
              >
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-paper text-foreground border border-border">
                      <Icon className="h-4 w-4 text-[#4f8a12]" />
                    </span>
                    <Badge variant="neutral">{sys.phaseTarget}</Badge>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      0{idx + 1} ——
                    </p>
                    <h3 className="mt-1 text-sm font-semibold tracking-tight text-foreground">
                      {sys.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {sys.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={sys.href}
                  className="relative z-10 mt-5 inline-flex items-center justify-between rounded-full border border-border bg-paper px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-[#10291a] hover:text-[#f6f7f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>View Specification</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </SpotlightCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
