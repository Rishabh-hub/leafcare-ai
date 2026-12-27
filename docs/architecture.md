# LeafCare AI — Phase 1 Architecture Overview

## Purpose
LeafCare AI is India's Intelligent Crop Health & Protection Platform. It separates presentation and orchestration (Next.js), structured persistence & auth (Supabase, Phase 2), and pretrained ML inference (Python + FastAPI + PyTorch, Phase 3).

## Monorepo Layout
- `frontend/`: Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Recharts, Leaflet.
- `ml-service/`: Python FastAPI service exposing `/health` and placeholder Plant Autopsy inference contracts.
- `docs/`: Architecture notes and phase documentation.

## Core Intelligence Engines (Planned)
1. **Plant Autopsy**: AI crop disease diagnosis using pretrained models only for verified supported Indian crops; unsupported crops receive an honest unsupported response.
2. **Sentinel**: India-wide environmental risk monitoring and early warnings backed by Open-Meteo weather telemetry and Leaflet maps.
3. **CropShield**: Explainable crop-specific intervention planning and scenario comparison.

## Supporting Systems (Planned)
1. **Knowledge Engine**: Verified Indian crop and disease reference library.
2. **Crop Memory**: Historical field/crop logs, scans, and interventions per farmer.
3. **Alert System**: Threshold-based environmental and disease risk notifications.
4. **AI Farmer Assistant**: Grounded advisory interface constrained by verified crop data.
