from datetime import datetime, timezone
from pydantic import Field
from app.models.base import Document

class Recommendation(Document):
    user_id: str
    priority: str  # "high", "medium", "low"
    title: str
    description: str
    action_label: str
    action_url: str
    category: str  # "dsa", "system_design", "revision", "assessment"
    is_completed: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "recommendations"
