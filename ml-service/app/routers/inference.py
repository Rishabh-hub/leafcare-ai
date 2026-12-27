"""Placeholder inference endpoints for Plant Autopsy (Phase 1)."""

from fastapi import APIRouter, HTTPException, status

from app.inference.registry import get_registered_crops
from app.schemas.health import InferenceStatusResponse

router = APIRouter(prefix="/api/v1/inference", tags=["Inference (Placeholder)"])


@router.get(
    "/status",
    response_model=InferenceStatusResponse,
    summary="Inference readiness and supported crop registry",
)
def inference_status() -> InferenceStatusResponse:
    """Return honest Phase 1 readiness status without fabricating predictions."""
    return InferenceStatusResponse(
        message=(
            "ML inference pipeline is scaffolded for Phase 1. "
            "Pretrained PyTorch models will be integrated in Phase 3."
        ),
        supported_crops=get_registered_crops(),
    )


@router.post("/predict", summary="Crop disease prediction placeholder")
def predict_placeholder() -> None:
    """Explicitly return 501 Not Implemented until real ML models are integrated."""
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail=(
            "Plant Autopsy inference is not active in Phase 1. "
            "No mock or fabricated predictions are returned."
        ),
    )
