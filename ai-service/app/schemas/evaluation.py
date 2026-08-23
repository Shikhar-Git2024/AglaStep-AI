from pydantic import BaseModel
from typing import Optional

class AnswerEvaluateRequest(BaseModel):
    answerId: Optional[str] = None
    questionId: Optional[str] = None
    candidateAnswer: str

class AnswerEvaluateResponse(BaseModel):
    status: str
    message: str
    score: Optional[float] = None
    feedback: Optional[str] = None
