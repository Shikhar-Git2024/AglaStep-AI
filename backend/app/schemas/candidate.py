from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class OnboardingStep1Request(BaseModel):
    full_name: str
    email: str
    password: str

class OnboardingStep2Request(BaseModel):
    college_name: str
    roll_number: str

class OnboardingStep3Request(BaseModel):
    degree: str
    branch: str
    grad_year: str
    score_type: str  # "cgpa" or "percentage"
    cgpa: Optional[float] = Field(None, ge=0.0, le=10.0)
    percentage: Optional[float] = Field(None, ge=0.0, le=100.0)
    studied_subjects: Optional[List[str]] = None

class TargetCalibrationRequest(BaseModel):
    target_company: str
    target_role: str
    target_timeline: str  # "30 Days", "60 Days", "90 Days"

class ProfileUpdateRequest(BaseModel):
    full_name: Optional[str] = None
    college_name: Optional[str] = None
    degree: Optional[str] = None
    branch: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    daily_reminder_enabled: Optional[bool] = None
    strict_timing_mode: Optional[bool] = None
