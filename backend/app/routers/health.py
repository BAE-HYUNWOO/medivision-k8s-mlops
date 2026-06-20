from fastapi import APIRouter, HTTPException
from app.core.config import get_settings
from app.core.model_loader import ModelBundle, ModelLoadError
from app.core.model_registry import get_loaded_model_bundle

router = APIRouter()


@router.get("/health")
def health():
    settings = get_settings()
    bundle = ModelBundle(settings.model_path)
    return {
        "status": "ok",
        "app": settings.app_name,
        "model_path": settings.model_path,
        "model_file_exists": bundle.available(),
        "model_service_url": settings.model_service_url,
        "proxy_disabled": settings.disable_model_proxy,
        "research_only": True,
    }


@router.get("/ready")
def ready():
    """Kubernetes readiness endpoint.

    The gateway backend can be ready if it proxies to model-service.
    The model API pod is ready only when its local checkpoint can be loaded.
    """
    settings = get_settings()
    if settings.model_service_url and not settings.disable_model_proxy:
        return {
            "status": "ready",
            "mode": "proxy",
            "model_service_url": settings.model_service_url,
        }

    try:
        bundle = get_loaded_model_bundle(settings.model_path)
    except ModelLoadError as exc:
        raise HTTPException(status_code=503, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"Model readiness failed: {exc}")

    return {
        "status": "ready",
        "mode": "local-model",
        "model_name": bundle.model_name,
        "task_type": bundle.task_type,
        "num_labels": len(bundle.class_names),
        "device": str(bundle.device),
    }
