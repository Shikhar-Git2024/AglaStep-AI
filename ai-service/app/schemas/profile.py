from pydantic import BaseModel
from typing import Optional, List, Dict, Any

class ProfileAnalyzeRequest(BaseModel):
    userId: str
    targetCompany: Optional[str] = None
    targetRole: Optional[str] = None

class ProfileAnalyzeResponse(BaseModel):
    status: str
    message: str
    skillGaps: List[str] = []
