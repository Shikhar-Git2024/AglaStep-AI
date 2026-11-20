from fastapi import APIRouter
from app.services.revision_engine import calculate_next_srs_review

router = APIRouter(prefix="/revision", tags=["Smart Revision & SRS"])

@router.get("/quiz")
async def get_diagnostic_quiz():
    return {
        "quiz_id": "diag_01",
        "title": "Daily 10-Min Diagnostic Quiz",
        "domain": "Core CS & DSA Fundamentals",
        "time_limit_seconds": 600,
        "questions": [
            {
                "id": "q1",
                "question": "What is the average time complexity of searching in a B-Tree of order m with n elements?",
                "options": ["O(1)", "O(log_m n)", "O(n)", "O(m log n)"],
                "correct_index": 1,
                "explanation": "A B-tree has height O(log_m n), and binary search inside a node takes O(log m), resulting in overall search time O(log n)."
            },
            {
                "id": "q2",
                "question": "Which scheduling algorithm is non-preemptive and eliminates starvation if aging is applied?",
                "options": ["First-Come, First-Served", "Shortest Job Next", "Priority Scheduling with Aging", "Round Robin"],
                "correct_index": 2,
                "explanation": "Priority scheduling with aging progressively increases the priority of waiting processes, preventing starvation."
            }
        ]
    }

@router.get("/mistakes")
async def get_mistakes():
    return [
        {
            "id": "err_101",
            "question_title": "Deadlock Prevention: Banker's Algorithm Safe State",
            "domain": "Core CS (Operating Systems)",
            "source_module": "OS Assessment Round 2",
            "srs_interval_days": 3,
            "next_review": "Today",
            "mastery_status": "needs_review"
        },
        {
            "id": "err_102",
            "question_title": "Dijkstra's Algorithm with Negative Edge Weights",
            "domain": "DSA (Graph Theory)",
            "source_module": "Amazon OA Simulator",
            "srs_interval_days": 1,
            "next_review": "Today",
            "mastery_status": "needs_review"
        }
    ]

@router.post("/retest/{mistake_id}")
async def retest_mistake(mistake_id: str, is_correct: bool = True):
    result = calculate_next_srs_review(current_interval_days=1, is_correct=is_correct)
    return {
        "mistake_id": mistake_id,
        "updated_srs": result
    }
