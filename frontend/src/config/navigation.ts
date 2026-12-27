import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  BookOpen,
  Bot,
  History,
  LayoutDashboard,
  Microscope,
  Radar,
  ShieldCheck,
} from "lucide-react";

export type NavGroup = "Overview" | "Core Engines" | "Supporting Systems";

export interface NavItem {
  href: string;
  label: string;
  group: NavGroup;
  description: string;
  icon: LucideIcon;
  phaseTarget: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Dashboard",
    group: "Overview",
    description: "Platform overview, architecture modules, and live service health.",
    icon: LayoutDashboard,
    phaseTarget: "Phase 1 Foundation",
  },
  {
    href: "/plant-autopsy",
    label: "Plant Autopsy",
    group: "Core Engines",
    description:
      "Pretrained PyTorch crop disease diagnosis for verified supported Indian crops.",
    icon: Microscope,
    phaseTarget: "Phase 3",
  },
  {
    href: "/sentinel",
    label: "Sentinel",
    group: "Core Engines",
    description:
      "India-wide environmental risk monitoring and early warnings via Open-Meteo and Leaflet.",
    icon: Radar,
    phaseTarget: "Phase 4",
  },
  {
    href: "/cropshield",
    label: "CropShield",
    group: "Core Engines",
    description:
      "Explainable crop-specific intervention planning and scenario comparison.",
    icon: ShieldCheck,
    phaseTarget: "Phase 4",
  },
  {
    href: "/knowledge",
    label: "Knowledge Centre",
    group: "Supporting Systems",
    description:
      "Verified Indian crop taxonomy, disease guides, and model support coverage.",
    icon: BookOpen,
    phaseTarget: "Phase 2",
  },
  {
    href: "/crop-memory",
    label: "Crop Memory",
    group: "Supporting Systems",
    description:
      "Persistent field plots, diagnosis history, and seasonal intervention logs.",
    icon: History,
    phaseTarget: "Phase 2",
  },
  {
    href: "/alerts",
    label: "Alerts",
    group: "Supporting Systems",
    description:
      "Threshold-based environmental and disease risk alert rules and history.",
    icon: BellRing,
    phaseTarget: "Phase 4",
  },
  {
    href: "/assistant",
    label: "Farmer Assistant",
    group: "Supporting Systems",
    description:
      "Grounded AI advisory interface linked to verified crop and weather context.",
    icon: Bot,
    phaseTarget: "Phase 5",
  },
];

export const NAV_GROUPS: NavGroup[] = [
  "Overview",
  "Core Engines",
  "Supporting Systems",
];
