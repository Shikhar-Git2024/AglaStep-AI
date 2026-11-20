import re
from typing import Dict, Any, List

CANONICAL_SKILLS = [
    "python", "javascript", "typescript", "java", "c++", "c", "golang", "react", "node.js",
    "express", "fastapi", "django", "html", "css", "mongodb", "postgresql", "mysql", "redis",
    "docker", "kubernetes", "aws", "gcp", "azure", "git", "linux", "rest api", "graphql",
    "data structures", "algorithms", "system design", "microservices", "ci/cd", "agile"
]

def parse_resume_text(text: str) -> Dict[str, Any]:
    text_lower = text.lower()
    matched_skills = []
    
    for skill in CANONICAL_SKILLS:
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, text_lower):
            matched_skills.append(skill.title() if len(skill) > 3 else skill.upper())
            
    # Calculate simulated ATS benchmark score
    ats_score = min(95, max(45, 50 + len(matched_skills) * 3))
    
    recommendations = [
        "Include quantifiable project metrics (e.g. 'reduced latency by 35%').",
        "Add core Computer Science subjects (DBMS, Operating Systems, Networks) in your education section.",
        "Ensure live hosted links or GitHub repository links are provided for projects."
    ]
    
    return {
        "ats_score": ats_score,
        "matched_skills": matched_skills,
        "missing_keywords": ["Distributed Systems", "Caching", "Unit Testing", "CI/CD"],
        "recommendations": recommendations
    }
