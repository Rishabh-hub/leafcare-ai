"""Pydantic response schemas for health and inference endpoints."""

from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Health check response payload."""

    status: Literal["ok"] = "ok"
    service: str
    version: str
    environment: str
    phase: str = "phase-1-foundation"
    models_loaded: bool = False
    timestamp: datetime = Field(description="UTC timestamp of health check")


class SupportedCropEntry(BaseModel):
    """Metadata for a crop entry in the future Plant Autopsy registry."""

    crop_id: str
    display_name: str
    model_status: Literal["not_loaded", "planned", "unsupported"]
    notes: str


class InferenceStatusResponse(BaseModel):
    """Honest status response for unimplemented inference endpoints."""

    status: Literal["not_implemented"] = "not_implemented"
    message: str
    supported_crops: list[SupportedCropEntry]
