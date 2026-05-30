from functools import lru_cache
from os import getenv


class Settings:
    def __init__(self) -> None:
        self.app_env = getenv("APP_ENV", "development")
        self.service_token = getenv("SERVICE_TOKEN", "dev-service-token")
        self.model_document_intelligence = getenv(
            "MODEL_DOCUMENT_INTELLIGENCE", "mock-document-intelligence"
        )
        self.model_sourcing = getenv("MODEL_SOURCING", "mock-sourcing")
        self.model_fit_analysis = getenv("MODEL_FIT_ANALYSIS", "mock-fit-analysis")
        self.model_artifacts = getenv("MODEL_ARTIFACTS", "mock-artifacts")


@lru_cache
def get_settings() -> Settings:
    return Settings()
