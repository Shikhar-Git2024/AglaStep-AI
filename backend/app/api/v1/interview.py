from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict
from app.services.interview_evaluator import evaluate_interview_response

router = APIRouter(prefix="/interviews", tags=["Adaptive Mock Interviewer"])

class MessageRequest(BaseModel):
    message: str
    history: List[Dict[str, str]]
    company: str = "Amazon"

@router.post("/start")
async def start_interview():
    return {
        "session_id": "mock_sess_891",
        "company": "Amazon",
        "role": "Software Development Engineer I (SDE-1)",
        "opening_question": "Hello! I am your AI Technical Interviewer today for the Amazon SDE-1 Technical Round. Could you briefly introduce a distributed system or full-stack project you engineered, and walk me through your key architectural decisions?"
    }

@router.post("/message")
async def send_interview_message(payload: MessageRequest):
    result = evaluate_interview_response(
        user_message=payload.message,
        previous_messages=payload.history,
        company=payload.company
    )
    return result

@router.get("/results/{session_id}")
async def get_interview_results(session_id: str):
    return {
        "session_id": session_id,
        "overall_score": 84,
        "technical_depth": 82,
        "communication_clarity": 88,
        "culture_fit": 85,
        "strengths": [
            "Clear articulation of modular architecture and trade-offs",
            "Strong understanding of database indexing and Redis caching patterns",
            "Demonstrated customer obsession and ownership in project examples"
        ],
        "areas_for_improvement": [
            "Explicitly discuss fallback strategies when external APIs fail",
            "Quantify time complexity during the initial code walkthrough"
        ]
    }
