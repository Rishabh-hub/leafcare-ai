import { BookOpen } from "lucide-react";
import { ModulePlaceholder } from "@/components/modules/module-placeholder";

export default function KnowledgePage() {
  return (
    <ModulePlaceholder
      title="Knowledge Centre"
      category="Supporting System"
      phaseTarget="Phase 2"
      summary="Structured catalogue of Indian crops, disease reference profiles, and transparent AI model support status."
      icon={BookOpen}
      plannedCapabilities={[
        "Extensible Indian crop catalogue with Kharif, Rabi, and Zaid season metadata",
        "Clear distinction between AI-diagnosis-supported crops and reference-only crops",
        "Searchable symptom guides and prevention practices",
      ]}
      guardrails={[
        "Transparently indicate which crops have validated ML models vs. reference-only entries",
        "Backed by Supabase PostgreSQL structured tables in Phase 2",
      ]}
    />
  );
}
