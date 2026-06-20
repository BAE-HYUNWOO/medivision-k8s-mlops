from __future__ import annotations

from functools import lru_cache

from app.core.model_loader import ModelBundle


@lru_cache(maxsize=4)
def get_loaded_model_bundle(model_path: str) -> ModelBundle:
    """Load and cache a model bundle per model path.

    The original implementation created a new ModelBundle for each request.
    This cache makes the model-serving pod behave more like an inference service:
    the model is loaded once per process and reused across requests.
    """
    bundle = ModelBundle(model_path)
    bundle.load()
    return bundle


def clear_model_cache() -> None:
    get_loaded_model_bundle.cache_clear()
