from datetime import datetime, timezone
from typing import List
from pydantic import Field
from app.models.base import Document

class Question(Document):
    title: str
    domain: str  # "dsa", "core_cs", "aptitude", "verbal"
    topic: str
    difficulty: str  # "easy", "medium", "hard"
    options: List[str]
    correct_index: int
    explanation: str
    company_tags: List[str] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "questions"
