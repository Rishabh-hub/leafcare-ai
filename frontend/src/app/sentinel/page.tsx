import { Radar } from "lucide-react";
import { ModulePlaceholder } from "@/components/modules/module-placeholder";

export default function SentinelPage() {
  return (
    <ModulePlaceholder
      title="Sentinel"
      category="Core Engine"
      phaseTarget="Phase 4"
      summary="India-wide environmental risk monitoring and early disease-favorable weather warnings powered by Open-Meteo and Leaflet."
      icon={Radar}
      plannedCapabilities={[
        "Interactive Leaflet + OpenStreetMap India district/pin-code map",
        "Live Open-Meteo temperature, humidity, leaf-wetness proxy, and rainfall telemetry",
        "Recharts multi-day weather and environmental risk trend charts",
        "Early-warning thresholds mapped to regional Indian crop risk profiles",
      ]}
      guardrails={[
        "Never fabricate weather readings or simulated disease outbreaks",
        "Clearly distinguish real Open-Meteo telemetry from illustrative documentation",
        "Geography anchored to India agricultural coordinates",
      ]}
    />
  );
}
