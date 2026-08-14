# pyrefly: ignore [missing-import]
from pydantic import BaseModel, Field


class HealthCheckResponse(BaseModel):
    status: str = Field(..., example="healthy")
    database: str = Field(..., example="healthy")
    redis: str = Field(..., example="healthy")
