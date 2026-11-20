from fastapi import APIRouter

router = APIRouter(prefix="/recommendations", tags=["Actionable Recommendations"])

@router.get("/list")
async def list_recommendations():
    return [
        {
            "id": "rec_01",
            "priority": "High",
            "title": "Master DP on Trees & Graphs",
            "description": "Amazon OAs frequently test tree traversal with memoization. Practice 3 key problems today.",
            "action_label": "Solve Problem",
            "action_url": "/dsa/course-schedule",
            "category": "DSA"
        },
        {
            "id": "rec_02",
            "priority": "High",
            "title": "Clear Mistake Error Log",
            "description": "You have 2 items due today in your spaced-repetition revision queue (Banker's Algorithm & Dijkstra).",
            "action_label": "Open Smart Revision",
            "action_url": "/revision",
            "category": "Revision"
        },
        {
            "id": "rec_03",
            "priority": "Medium",
            "title": "Complete SDE-1 Mock Interview",
            "description": "Simulate a live 15-minute technical round with our AI Interviewer to practice explaining latency trade-offs.",
            "action_label": "Start Mock Interview",
            "action_url": "/interview",
            "category": "Interview"
        }
    ]
