from fastapi import APIRouter
from app.schemas.profile import ProfileAnalyzeRequest, ProfileAnalyzeResponse

router = APIRouter()

@router.post("/personalization/analyze", response_model=ProfileAnalyzeResponse)
async def analyze_personalization(payload: ProfileAnalyzeRequest):
    return ProfileAnalyzeResponse(
        status="not_implemented",
        message="Personalization analysis is pending implementation"
    )
