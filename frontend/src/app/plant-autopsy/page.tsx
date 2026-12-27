import { Microscope } from "lucide-react";
import { ModulePlaceholder } from "@/components/modules/module-placeholder";

export default function PlantAutopsyPage() {
  return (
    <ModulePlaceholder
      title="Plant Autopsy"
      category="Core Engine"
      phaseTarget="Phase 3"
      summary="AI crop disease diagnosis using verified pretrained PyTorch models hosted by the Python ML inference service."
      icon={Microscope}
      plannedCapabilities={[
        "Leaf image upload and quality validation before inference",
        "Pretrained PyTorch disease classification strictly for verified supported Indian crops",
        "Honest unsupported-crop response for crops outside the validated model registry",
        "Confidence score reporting and persistence into Crop Memory",
      ]}
      guardrails={[
        "Never fabricate ML predictions or fake confidence scores",
        "Never claim disease model support for crops without a validated model",
        "All inference runs inside the dedicated Python ml-service",
      ]}
    />
  );
}
