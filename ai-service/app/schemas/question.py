from pydantic import BaseModel
from typing import Optional, List

class QuestionGenerateRequest(BaseModel):
    userId: Optional[str] = None
    targetRole: Optional[str] = None
    targetCompany: Optional[str] = None
    domain: Optional[str] = None

class QuestionGenerateResponse(BaseModel):
    status: str
    message: str
    questions: List[dict] = []
