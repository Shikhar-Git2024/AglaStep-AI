from datetime import datetime, timezone
from typing import List, Dict
from pydantic import Field
from app.models.base import Document

class InterviewSession(Document):
    user_id: str
    target_company: str = "Amazon"
    target_role: str = "Software Development Engineer I (SDE-1)"
    interview_type: str = "Technical & Behavioral"
    status: str = "completed"  # "in_progress", "completed"
    messages: List[Dict[str, str]] = Field(default_factory=list)
    overall_score: int = 84
    technical_accuracy: int = 82
    communication_clarity: int = 86
    strengths: List[str] = Field(default_factory=list)
    areas_for_improvement: List[str] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "interview_sessions"
