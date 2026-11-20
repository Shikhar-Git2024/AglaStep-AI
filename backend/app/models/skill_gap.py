from datetime import datetime, timezone
from typing import List, Dict, Any
from pydantic import Field
from app.models.base import Document

class SkillGap(Document):
    user_id: str
    target_company: str
    target_role: str
    technical_skills: List[Dict[str, Any]] = Field(default_factory=list)
    behavioral_competencies: List[Dict[str, Any]] = Field(default_factory=list)
    overall_gap_percentage: int = 35
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "skill_gaps"
