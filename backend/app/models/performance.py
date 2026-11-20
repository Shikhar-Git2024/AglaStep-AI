from datetime import datetime, timezone
from typing import List, Dict, Any
from pydantic import Field
from app.models.base import Document

class PerformanceRecord(Document):
    user_id: str
    target_company: str
    target_role: str
    readiness_percentage: int = 68
    domain_scores: Dict[str, int] = Field(default_factory=dict)
    trajectory_points: List[Dict[str, Any]] = Field(default_factory=list)
    recorded_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "performance_records"
