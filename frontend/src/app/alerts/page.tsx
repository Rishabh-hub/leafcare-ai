import { BellRing } from "lucide-react";
import { ModulePlaceholder } from "@/components/modules/module-placeholder";

export default function AlertsPage() {
  return (
    <ModulePlaceholder
      title="Alerts"
      category="Supporting System"
      phaseTarget="Phase 4"
      summary="Threshold-based early warning system connecting Sentinel weather anomalies with user crop plots."
      icon={BellRing}
      plannedCapabilities={[
        "Configurable humidity, rainfall, and temperature risk alerts per plot",
        "Alert severity feed and acknowledgement tracking",
        "Integration with CropShield preventive action plans",
      ]}
      guardrails={[
        "Alerts trigger only from real Open-Meteo readings or verified scans",
        "No simulated outbreak alerts in production flows",
      ]}
    />
  );
}
