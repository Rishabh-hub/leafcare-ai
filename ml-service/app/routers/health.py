"""Health check endpoints for LeafCare AI ML Service."""

from datetime import datetime, timezone
from fastapi import APIRouter, Depends

from app.core.config import Settings, get_settings
from app.inference.pipeline import PlaceholderDiagnosisPipeline
from app.schemas.health import HealthResponse

router = APIRouter(tags=["Health"])
_pipeline = PlaceholderDiagnosisPipeline()


@router.get("/", response_model=HealthResponse, summary="Service root status")
@router.get("/health", response_model=HealthResponse, summary="Service health check")
def health_check(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Return live service health and model readiness status."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
        models_loaded=_pipeline.is_ready(),
        timestamp=datetime.now(timezone.utc),
    )
