from pydantic import BaseModel, Field


class PredictionResponse(BaseModel):
    predicted_index: int
    predicted_label: str
    confidence: float = Field(ge=0, le=1)
    probabilities: dict[str, float]
    positive_labels: list[str] = Field(default_factory=list)
    task_type: str = "multiclass"
    disclaimer: str


class GradCamPredictionResponse(PredictionResponse):
    gradcam_png_base64: str
