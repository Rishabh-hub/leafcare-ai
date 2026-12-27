import { ShieldCheck } from "lucide-react";
import { ModulePlaceholder } from "@/components/modules/module-placeholder";

export default function CropShieldPage() {
  return (
    <ModulePlaceholder
      title="CropShield"
      category="Core Engine"
      phaseTarget="Phase 4"
      summary="Explainable crop-specific intervention planning and scenario comparison for Indian farming conditions."
      icon={ShieldCheck}
      plannedCapabilities={[
        "Compare cultural, biological, and chemical intervention scenarios side-by-side",
        "Explain rationale using Plant Autopsy findings and Sentinel weather windows",
        "Track safety intervals, application timing, and cost/impact trade-offs",
      ]}
      guardrails={[
        "Recommendations must stay grounded in verified agronomic knowledge",
        "Every intervention scenario shows explicit assumptions and trade-offs",
      ]}
    />
  );
}
