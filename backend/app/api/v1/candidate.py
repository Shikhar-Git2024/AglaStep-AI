from fastapi import APIRouter, HTTPException, UploadFile, File
from typing import Dict, Any
from app.schemas.candidate import OnboardingStep2Request, OnboardingStep3Request, TargetCalibrationRequest, ProfileUpdateRequest
from app.services.gap_analyzer import analyze_skill_gaps

router = APIRouter(prefix="/candidate", tags=["Candidate & Onboarding"])

@router.get("/profile")
async def get_profile():
    return {
        "full_name": "Rahul Sharma",
        "email": "rahul.sharma@nitt.edu",
        "college_name": "National Institute of Technology, Trichy",
        "roll_number": "2022CS0148",
        "verification_status": "verified",
        "degree": "B.Tech / B.E.",
        "branch": "Computer Science & Engineering",
        "grad_year": "2026",
        "score_type": "cgpa",
        "cgpa": 8.45,
        "target_company": "Amazon",
        "target_role": "Software Development Engineer I (SDE-1)",
        "target_timeline": "90 Days",
        "estimated_readiness": 42,
        "streak_days": 4,
        "tasks_done_today": 2,
        "tasks_target_today": 3,
        "linkedin_url": "https://linkedin.com/in/rahulsharma",
        "github_url": "https://github.com/rahulsharma"
    }

@router.post("/verify-id")
async def verify_student_id():
    # Live institutional verification check (simulated instant verify)
    return {
        "status": "verified",
        "verification_badge": "✓ Document Verified: Institution Match Confirmed",
        "verified_at": "2026-11-20T21:00:00Z"
    }

@router.post("/verify-certificate")
async def verify_certificate():
    return {
        "status": "verified",
        "verification_badge": "✓ Certificate Authenticity Verified",
        "verified_at": "2026-11-20T21:00:00Z"
    }

@router.post("/target")
async def calibrate_target(payload: TargetCalibrationRequest):
    analysis = analyze_skill_gaps(
        candidate_skills=["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Java"],
        target_company=payload.target_company,
        target_role=payload.target_role
    )
    return {
        "success": True,
        "message": f"Target calibrated for {payload.target_company} · {payload.target_role}",
        "analysis": analysis
    }

@router.put("/profile")
async def update_profile(payload: ProfileUpdateRequest):
    return {
        "success": True,
        "message": "Profile updated successfully",
        "data": payload.dict(exclude_unset=True)
    }
