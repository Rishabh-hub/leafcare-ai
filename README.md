# LeafCare AI — India's Intelligent Crop Health & Protection Platform

**LeafCare AI** is a modular crop health platform built on a clean separation between presentation (`frontend/` — Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, React Bits, Uiverse-adapted UI) and dedicated ML inference (`ml-service/` — Python FastAPI + Uvicorn + Pydantic).

## Repository Structure

```text
leafcare-ai/
├── frontend/          # Next.js App Router, TypeScript, Tailwind v4, React Bits, Recharts, Leaflet
├── ml-service/        # Python FastAPI service (/health + placeholder inference contracts)
├── docs/              # Architecture documentation
├── .env.example       # Shared environment template (empty secret values)
├── .gitignore         # Excludes node_modules, .venv, .next, model weights, and all .env files
└── README.md
```

## Current Foundation Scope

- **Frontend (`frontend/`)**: Responsive botanical UI shell with desktop sidebar, mobile slide-over drawer, live ML `/health` status indicator (`StatusMark`), inset hero showcase, 3D tilt Core Engine cards, `SpotlightCard` supporting system cards, and honest Phase 1 placeholder pages for **Plant Autopsy**, **Sentinel**, **CropShield**, **Knowledge Centre**, **Crop Memory**, **Alerts**, and **Farmer Assistant**.
- **ML Service (`ml-service/`)**: FastAPI + Uvicorn + Pydantic service exposing `/health`, `/api/v1/inference/status`, and `/api/v1/inference/predict` (`501 Not Implemented` placeholder). No mock predictions or downloaded weights are included.
- **Database**: Supabase PostgreSQL schema and migrations are scheduled for Phase 2.

---

## Prerequisites

- **Node.js** 20+ and **npm**
- **Python** 3.11+ (tested on Python 3.12)

---

## Setup & Startup

### 1. Local Environment Files

Create local `.env` files from the templates (**never commit `.env` or `.env.local`**):

```powershell
Copy-Item frontend\.env.example frontend\.env.local
Copy-Item ml-service\.env.example ml-service\.env
```

### 2. Python ML Service (`ml-service/`)

```powershell
cd ml-service
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

ML service endpoints:
- `GET http://localhost:8000/health`
- `GET http://localhost:8000/api/v1/inference/status`
- `GET http://localhost:8000/docs`

### 3. Next.js Frontend (`frontend/`)

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`.
