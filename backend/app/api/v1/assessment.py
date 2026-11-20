from fastapi import APIRouter
from typing import List, Dict, Any

router = APIRouter(prefix="/assessments", tags=["Assessments & Quizzes"])

@router.get("/list")
async def list_assessments():
    return [
        {
            "id": "oa_amazon_01",
            "title": "Amazon Online Assessment Round 1 Simulator",
            "duration_minutes": 60,
            "question_count": 15,
            "status": "Available",
            "company": "Amazon"
        },
        {
            "id": "oa_tcs_01",
            "title": "TCS Prime Advanced Coding & Aptitude Test",
            "duration_minutes": 90,
            "question_count": 25,
            "status": "Available",
            "company": "TCS Digital / Prime"
        }
    ]

@router.get("/{assessment_id}")
async def get_assessment_details(assessment_id: str):
    return {
        "id": assessment_id,
        "title": "Amazon Online Assessment Simulator",
        "duration_minutes": 60,
        "questions": [
            {
                "id": 1,
                "domain": "DSA",
                "question": "What is the optimal recurrence relation for the House Robber problem?",
                "options": [
                    "dp[i] = max(dp[i-1], dp[i-2] + nums[i])",
                    "dp[i] = dp[i-1] + dp[i-2]",
                    "dp[i] = min(dp[i-1], nums[i])",
                    "dp[i] = max(nums[i], dp[i-1] * nums[i])"
                ],
                "correct_index": 0
            }
        ]
    }
