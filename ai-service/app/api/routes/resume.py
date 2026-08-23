from fastapi import APIRouter
from app.schemas.resume import ResumeAnalyzeRequest, ResumeAnalyzeResponse

router = APIRouter()

@router.post("/resume/analyze", response_model=ResumeAnalyzeResponse)
async def analyze_resume(payload: ResumeAnalyzeRequest):
    return ResumeAnalyzeResponse(
        status="not_implemented",
        message="Resume intelligence extraction is pending implementation"
    )
