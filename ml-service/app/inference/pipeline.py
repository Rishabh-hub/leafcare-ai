"""Placeholder inference pipeline interface for Plant Autopsy.

In later phases, this module will load verified PyTorch models,
validate input leaf imagery, and return calibrated predictions or an
honest unsupported response when a crop/disease class is out of scope.
"""

from abc import ABC, abstractmethod
from typing import Any


class BaseCropDiagnosisPipeline(ABC):
    """Abstract contract for crop disease inference pipelines."""

    @abstractmethod
    def is_ready(self) -> bool:
        """Return True only when validated model weights are loaded."""

    @abstractmethod
    def predict(self, image_bytes: bytes, crop_id: str) -> dict[str, Any]:
        """Run crop disease inference on validated input bytes."""


class PlaceholderDiagnosisPipeline(BaseCropDiagnosisPipeline):
    """Phase 1 placeholder that explicitly rejects inference requests."""

    def is_ready(self) -> bool:
        return False

    def predict(self, image_bytes: bytes, crop_id: str) -> dict[str, Any]:
        raise NotImplementedError(
            "Plant Autopsy ML inference is not yet enabled in Phase 1. "
            "No model weights are loaded."
        )
