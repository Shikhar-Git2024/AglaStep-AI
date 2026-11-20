from datetime import datetime, timezone
from typing import List, Optional
from pydantic import Field
from app.models.base import Document

class Resume(Document):
    user_id: str
    file_name: str
    file_url: str
    ats_score: int = 78
    parsed_skills: List[str] = Field(default_factory=list)
    missing_skills: List[str] = Field(default_factory=list)
    recommendations: List[str] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "resumes"
