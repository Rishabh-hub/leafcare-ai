"""Placeholder crop and model registry for Phase 1.

No pretrained models are downloaded or loaded in Phase 1.
This module establishes the separation between verified supported crops
and unsupported crops so predictions are never fabricated.
"""

from app.schemas.health import SupportedCropEntry


def get_registered_crops() -> list[SupportedCropEntry]:
    """Return the initial Phase 1 crop model registry status."""
    return [
        SupportedCropEntry(
            crop_id="rice",
            display_name="Rice (Paddy)",
            model_status="planned",
            notes="Pretrained disease classification model integration scheduled for Phase 3.",
        ),
        SupportedCropEntry(
            crop_id="wheat",
            display_name="Wheat",
            model_status="planned",
            notes="Pretrained disease classification model integration scheduled for Phase 3.",
        ),
        SupportedCropEntry(
            crop_id="tomato",
            display_name="Tomato",
            model_status="planned",
            notes="Pretrained disease classification model integration scheduled for Phase 3.",
        ),
        SupportedCropEntry(
            crop_id="potato",
            display_name="Potato",
            model_status="planned",
            notes="Pretrained disease classification model integration scheduled for Phase 3.",
        ),
    ]
