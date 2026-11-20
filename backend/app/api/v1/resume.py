from fastapi import APIRouter, UploadFile, File
from app.services.resume_parser import parse_resume_text

router = APIRouter(prefix="/resume", tags=["Resume Intelligence"])

@router.post("/upload")
async def upload_resume(file: UploadFile = File(None)):
    filename = file.filename if file else "sample_resume.pdf"
    sample_text = """
    Rahul Sharma - B.Tech Computer Science (2026)
    Skills: Python, JavaScript, React, FastAPI, Node.js, MongoDB, Docker, Git, REST API, Data Structures, Algorithms.
    Project: Full-stack placement management system with real-time analytics.
    """
    analysis = parse_resume_text(sample_text)
    return {
        "success": True,
        "resume_id": "res_84920",
        "file_name": filename,
        "ats_score": analysis["ats_score"],
        "matched_skills": analysis["matched_skills"],
        "missing_keywords": analysis["missing_keywords"],
        "recommendations": analysis["recommendations"]
    }

@router.get("/results/{resume_id}")
async def get_resume_results(resume_id: str):
    return {
        "resume_id": resume_id,
        "ats_score": 78,
        "matched_skills": ["Python", "FastAPI", "React", "MongoDB", "Data Structures", "Algorithms", "Git"],
        "missing_keywords": ["Distributed Systems", "Caching", "Unit Testing", "CI/CD"],
        "recommendations": [
            "Quantify project outcomes with concrete latency and throughput numbers.",
            "Add high-frequency SDE-1 keywords: Redis, Kafka, Concurrency.",
            "Verify all project URLs are clickable and live."
        ]
    }
