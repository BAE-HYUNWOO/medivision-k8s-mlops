from functools import lru_cache
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "MediVision Quality Lab API"
    api_prefix: str = "/api"
    model_path: str = "../models/chexpert_multilabel_best_model.pth"
    model_service_url: str | None = None
    disable_model_proxy: bool = False
    allowed_origins: str = "http://localhost:5173,http://localhost:3000,http://localhost:31046,http://medivision.local"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


@lru_cache
def get_settings() -> Settings:
    return Settings()
