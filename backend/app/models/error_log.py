from datetime import datetime, timezone
from typing import Optional
from pydantic import Field
from app.models.base import Document

class ErrorLog(Document):
    user_id: str
    question_id: Optional[str] = None
    question_title: str
    domain: str  # "dsa", "core_cs", "aptitude", "verbal"
    topic: str
    source_module: str  # "assessment", "revision_quiz", "dsa", "interview"
    failed_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    srs_interval_days: int = 1
    next_review_date: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    mastery_status: str = "needs_review"  # "needs_review", "reviewing", "mastered"
    times_tested: int = 1
    notes: Optional[str] = None

    class Settings:
        name = "error_logs"
