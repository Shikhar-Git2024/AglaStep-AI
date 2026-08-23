from pydantic import BaseModel
from typing import Optional, List

class RecommendationGenerateRequest(BaseModel):
    userId: str

class RecommendationGenerateResponse(BaseModel):
    status: str
    message: str
    recommendations: List[dict] = []
