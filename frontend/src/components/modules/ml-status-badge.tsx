"use client";

import { useEffect, useState } from "react";
import StatusMark, { type StatusMarkStatus } from "@/components/StatusMark";
import { cn } from "@/lib/utils";

type HealthState = "checking" | "online" | "offline";

interface MlHealthPayload {
  status: string;
  service: string;
  version: string;
  models_loaded: boolean;
}

const ML_BASE_URL =
  process.env.NEXT_PUBLIC_ML_SERVICE_URL ?? "http://localhost:8000";

const STATUS_MAP: Record<HealthState, StatusMarkStatus> = {
  checking: "running",
  online: "done",
  offline: "failed",
};

/** Queries the Python FastAPI ML service /health endpoint using React Bits StatusMark. */
export function MlStatusBadge() {
  const [state, setState] = useState<HealthState>("checking");
  const [payload, setPayload] = useState<MlHealthPayload | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function checkHealth() {
      try {
        const res = await fetch(`${ML_BASE_URL}/health`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) {
          setState("offline");
          return;
        }
        const data = (await res.json()) as MlHealthPayload;
        setPayload(data);
        setState(data.status === "ok" ? "online" : "offline");
      } catch {
        if (!controller.signal.aborted) {
          setState("offline");
        }
      }
    }

    void checkHealth();
    return () => controller.abort();
  }, []);

  const text =
    state === "checking"
      ? "ML Service: Checking"
      : state === "offline"
        ? "ML Service: Unreachable"
        : `ML Service: Online (${payload?.models_loaded ? "Models Ready" : "No Models Loaded"})`;

  return (
    <div
      title={
        state === "offline"
          ? `Expected at ${ML_BASE_URL}/health`
          : `${payload?.service ?? "ML Service"} v${payload?.version ?? "0.1.0"}`
      }
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:gap-2 sm:px-3",
        state === "online" &&
          "border-emerald-900/15 bg-emerald-50/90 text-emerald-950",
        state === "offline" &&
          "border-amber-900/20 bg-amber-50/90 text-amber-950",
        state === "checking" &&
          "border-border bg-secondary text-foreground"
      )}
    >
      <StatusMark
        status={STATUS_MAP[state]}
        size={15}
        strokeWidth={2.2}
        doneColor="#4f8a12"
        errorColor="#b45309"
        color="#10291a"
      />
      {state === "online" ? (
        <span>
          <span className="sm:hidden">ML: Online</span>
          <span className="hidden sm:inline">{text}</span>
        </span>
      ) : state === "offline" ? (
        <span>
          <span className="sm:hidden">ML: Offline</span>
          <span className="hidden sm:inline">{text}</span>
        </span>
      ) : (
        <span>
          <span className="sm:hidden">ML: Checking</span>
          <span className="hidden sm:inline">{text}</span>
        </span>
      )}
    </div>
  );
}
