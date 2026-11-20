from fastapi import APIRouter
from pydantic import BaseModel
from app.services.code_runner import execute_code_submission

router = APIRouter(prefix="/dsa", tags=["DSA Problem Library & Code Runner"])

class CodeSubmission(BaseModel):
    code: str
    language: str

PROBLEMS = [
    {
        "slug": "two-sum",
        "title": "Two Sum",
        "difficulty": "Easy",
        "topic": "Arrays & Hashing",
        "solved": True,
        "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
        "starter_code": {
            "javascript": "function solve(nums, target) {\n    // Write your code here\n}",
            "python": "def solve(nums, target):\n    # Write your code here\n    pass",
            "java": "class Solution {\n    public int[] solve(int[] nums, int target) {\n        return new int[]{};\n    }\n}",
            "cpp": "class Solution {\npublic:\n    vector<int> solve(vector<int>& nums, int target) {\n        return {};\n    }\n};"
        }
    },
    {
        "slug": "lru-cache",
        "title": "LRU Cache Design",
        "difficulty": "Medium",
        "topic": "Linked List / Hash Map",
        "solved": False,
        "description": "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
        "starter_code": {
            "javascript": "class LRUCache {\n    constructor(capacity) {}\n    get(key) {}\n    put(key, value) {}\n}",
            "python": "class LRUCache:\n    def __init__(self, capacity: int):\n        pass\n    def get(self, key: int) -> int:\n        return -1\n    def put(self, key: int, value: int) -> None:\n        pass"
        }
    },
    {
        "slug": "course-schedule",
        "title": "Course Schedule (Topological Sort)",
        "difficulty": "Medium",
        "topic": "Graphs",
        "solved": False,
        "description": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. Determine if you can finish all courses.",
        "starter_code": {
            "python": "def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:\n    pass"
        }
    }
]

@router.get("/problems")
async def list_problems():
    return PROBLEMS

@router.get("/problems/{slug}")
async def get_problem(slug: str):
    for p in PROBLEMS:
        if p["slug"] == slug:
            return p
    return PROBLEMS[0]

@router.post("/problems/{slug}/submit")
async def submit_code(slug: str, payload: CodeSubmission):
    result = execute_code_submission(code=payload.code, language=payload.language, problem_slug=slug)
    return result
