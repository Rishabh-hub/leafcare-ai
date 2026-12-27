import { History } from "lucide-react";
import { ModulePlaceholder } from "@/components/modules/module-placeholder";

export default function CropMemoryPage() {
  return (
    <ModulePlaceholder
      title="Crop Memory"
      category="Supporting System"
      phaseTarget="Phase 2"
      summary="Longitudinal farm plot history linking leaf diagnoses, weather snapshots, and CropShield interventions."
      icon={History}
      plannedCapabilities={[
        "Authenticated user plot profiles and seasonal crop logs via Supabase Auth",
        "Timeline of Plant Autopsy scans and intervention outcomes",
        "Historical trend analysis via Recharts",
      ]}
      guardrails={[
        "Protected by Supabase Row-Level Security (RLS) in Phase 2",
        "Database schema intentionally deferred to Phase 2",
      ]}
    />
  );
}
