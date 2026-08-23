from fastapi import APIRouter
from app.schemas.evaluation import AnswerEvaluateRequest, AnswerEvaluateResponse

router = APIRouter()

@router.post("/evaluation/answer", response_model=AnswerEvaluateResponse)
async def evaluate_answer(payload: AnswerEvaluateRequest):
    return AnswerEvaluateResponse(
        status="not_implemented",
        message="Answer evaluation logic is pending implementation"
    )
