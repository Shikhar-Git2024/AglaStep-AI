from pydantic import BaseModel
from typing import Optional, Dict, Any

class ResumeAnalyzeRequest(BaseModel):
    resumeId: str
    fileUrl: str

class ResumeAnalyzeResponse(BaseModel):
    status: str
    message: str
    data: Optional[Dict[str, Any]] = None
