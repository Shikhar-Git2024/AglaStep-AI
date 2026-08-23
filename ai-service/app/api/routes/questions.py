from fastapi import APIRouter
from app.schemas.question import QuestionGenerateRequest, QuestionGenerateResponse

router = APIRouter()

@router.post("/questions/generate", response_model=QuestionGenerateResponse)
async def generate_questions(payload: QuestionGenerateRequest):
    return QuestionGenerateResponse(
        status="not_implemented",
        message="Adaptive question generation is pending implementation"
    )
