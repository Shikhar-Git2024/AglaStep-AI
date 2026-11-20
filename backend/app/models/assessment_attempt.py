from datetime import datetime, timezone
from typing import List, Dict, Any
from pydantic import Field
from app.models.base import Document

class AssessmentAttempt(Document):
    user_id: str
    assessment_title: str
    domain: str
    score_percentage: int
    correct_count: int
    total_questions: int
    time_spent_seconds: int
    answers: List[Dict[str, Any]] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "assessment_attempts"
