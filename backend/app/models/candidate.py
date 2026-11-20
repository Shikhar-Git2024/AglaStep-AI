from datetime import datetime, timezone
from typing import List, Optional
from pydantic import Field
from app.models.base import Document

class CandidateProfile(Document):
    user_id: str
    college_name: str
    roll_number: str
    college_id_doc_url: Optional[str] = None
    verification_status: str = "verified"  # "pending", "verified", "unsuccessful"
    
    # Academic Profile (Strict numeric CGPA / Percentage)
    degree: str = "B.Tech / B.E."
    branch: str = "Computer Science & Engineering"
    grad_year: str = "2026"
    score_type: str = "cgpa"  # "cgpa" or "percentage"
    cgpa: Optional[float] = 8.45
    percentage: Optional[float] = None
    studied_subjects: List[str] = Field(default_factory=lambda: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Computer Networks"])
    certificates: List[dict] = Field(default_factory=list)
    
    # Target Placement Calibration
    target_company: str = "Amazon"
    target_role: str = "Software Development Engineer I (SDE-1)"
    target_timeline: str = "90 Days"
    estimated_readiness: int = 42
    
    # Telemetry & Study Habits
    streak_days: int = 4
    tasks_done_today: int = 2
    tasks_target_today: int = 3
    daily_reminder_enabled: bool = True
    strict_timing_mode: bool = True
    
    # Social / Portfolio
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "candidate_profiles"
