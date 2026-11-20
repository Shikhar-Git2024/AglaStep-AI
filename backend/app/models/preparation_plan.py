from datetime import datetime, timezone
from typing import List, Dict, Any
from pydantic import Field
from app.models.base import Document

class PreparationPlan(Document):
    user_id: str
    target_company: str
    target_role: str
    horizon_days: int = 90
    phases: List[Dict[str, Any]] = Field(default_factory=list)
    current_phase: int = 1
    progress_percentage: int = 35
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "preparation_plans"
