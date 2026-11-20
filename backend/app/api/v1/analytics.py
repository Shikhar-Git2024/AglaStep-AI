from fastapi import APIRouter

router = APIRouter(prefix="/analytics", tags=["Longitudinal Analytics"])

@router.get("/readiness")
async def get_readiness_metrics(timeframe: str = "30d"):
    return {
        "timeframe": timeframe,
        "overall_readiness": 68,
        "baseline_readiness": 42,
        "delta": "+26%",
        "domain_breakdown": {
            "dsa": 72,
            "core_cs": 65,
            "aptitude": 74,
            "verbal": 81,
            "mock_interviews": 84
        },
        "trajectory": [
            {"day": "Day 1", "score": 42},
            {"day": "Day 10", "score": 50},
            {"day": "Day 20", "score": 61},
            {"day": "Day 30", "score": 68}
        ],
        "streak_days": 4,
        "solved_problems_count": 24,
        "mastered_mistakes_count": 18
    }
