from datetime import datetime, timezone
from typing import List, Dict, Any
from pydantic import Field
from app.models.base import Document

class DsaProblem(Document):
    slug: str
    title: str
    difficulty: str  # "Easy", "Medium", "Hard"
    topic: str
    description: str
    starter_code: Dict[str, str] = Field(default_factory=dict)
    test_cases: List[Dict[str, Any]] = Field(default_factory=list)
    company_tags: List[str] = Field(default_factory=list)
    solved: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "dsa_problems"
