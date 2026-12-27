import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import StatusMark from "@/components/StatusMark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ModulePlaceholderProps {
  title: string;
  category: "Core Engine" | "Supporting System";
  phaseTarget: string;
  summary: string;
  icon: LucideIcon;
  plannedCapabilities: string[];
  guardrails: string[];
}

/**
 * Reusable Phase 1 placeholder surface using React Bits SpotlightCard & StatusMark
 * alongside LeafCare's botanical palette.
 */
export function ModulePlaceholder({
  title,
  category,
  phaseTarget,
  summary,
  icon: Icon,
  plannedCapabilities,
  guardrails,
}: ModulePlaceholderProps) {
  return (
    <div className="space-y-6">
      <SpotlightCard
        theme="light"
        spotlightColor="#4f8a12"
        intensity={0.14}
        borderGlow={0.5}
        grain={0.12}
        className="rounded-[24px] border border-border bg-white p-6 sm:p-8"
      >
        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10291a] text-[#c6f35c]">
                <Icon className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="lime-chip">{category}</span>
                  <Badge variant="neutral">Placeholder · {phaseTarget}</Badge>
                </div>
                <h2 className="text-2xl font-medium tracking-[-0.03em] text-foreground">
                  {title}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {summary}
                </p>
              </div>
            </div>

            <Link href="/">
              <Button variant="outline" size="sm" className="bg-paper">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            </Link>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-dashed border-border bg-paper p-4 text-sm text-muted-foreground">
            <StatusMark
              status="pending"
              size={18}
              color="#4f8a12"
              className="mt-0.5 shrink-0"
            />
            <div>
              <p className="font-medium text-foreground">
                Phase 1 Status: Scaffolded &amp; Verified (Not Yet Implemented)
              </p>
              <p className="mt-0.5 text-xs leading-relaxed">
                This route is part of the verified Phase 1 monorepo foundation.
                No mock predictions, synthetic weather data, or unverified
                outputs are shown here.
              </p>
            </div>
          </div>
        </div>
      </SpotlightCard>

      <div className="grid gap-5 md:grid-cols-2">
        <SpotlightCard
          theme="light"
          spotlightColor="#4f8a12"
          intensity={0.12}
          borderGlow={0.4}
          className="rounded-[20px] border border-border bg-white p-6"
        >
          <div className="relative z-10 space-y-4">
            <div>
              <p className="mono-label text-muted-foreground">
                [ Planned Scope · {phaseTarget} ]
              </p>
              <h3 className="mt-1 text-base font-semibold tracking-tight text-foreground">
                Upcoming Capabilities
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-foreground">
              {plannedCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4f8a12]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>

        <SpotlightCard
          theme="light"
          spotlightColor="#10291a"
          intensity={0.1}
          borderGlow={0.35}
          className="rounded-[20px] border border-border bg-paper p-6"
        >
          <div className="relative z-10 space-y-4">
            <div>
              <p className="mono-label text-muted-foreground">
                [ Scientific Guardrails ]
              </p>
              <h3 className="mt-1 text-base font-semibold tracking-tight text-foreground">
                Integrity Constraints
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {guardrails.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4f8a12]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
