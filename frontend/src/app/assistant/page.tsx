import { Bot } from "lucide-react";
import { ModulePlaceholder } from "@/components/modules/module-placeholder";

export default function FarmerAssistantPage() {
  return (
    <ModulePlaceholder
      title="Farmer Assistant"
      category="Supporting System"
      phaseTarget="Phase 5"
      summary="Grounded AI Farmer Assistant that synthesizes Knowledge Engine, Crop Memory, and Sentinel context."
      icon={Bot}
      plannedCapabilities={[
        "Natural-language Q&A grounded in verified crop records and local weather",
        "Step-by-step guidance referencing CropShield intervention plans",
        "Clear refusal/fallback when a crop or condition lacks verified data",
      ]}
      guardrails={[
        "LLM API keys must remain server-side in environment variables",
        "Responses must cite retrieved platform context rather than inventing facts",
      ]}
    />
  );
}
