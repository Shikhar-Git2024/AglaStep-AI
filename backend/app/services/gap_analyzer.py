from typing import Dict, Any, List

COMPANY_BENCHMARKS = {
    "Amazon": {
        "required_skills": ["Data Structures", "Algorithms", "System Design", "Operating Systems", "DBMS", "Java", "AWS"],
        "min_readiness": 75,
        "primary_focus": "DSA (Trees, DP, Graphs) and Leadership Principles"
    },
    "Microsoft": {
        "required_skills": ["Data Structures", "Algorithms", "Operating Systems", "C++", "System Architecture", "Concurrency"],
        "min_readiness": 72,
        "primary_focus": "System Scalability, Clean Code, Tree & Graph Traversals"
    },
    "Google": {
        "required_skills": ["Advanced Algorithms", "Dynamic Programming", "Math & Logic", "Distributed Systems", "C++", "Python"],
        "min_readiness": 82,
        "primary_focus": "Optimal Time/Space Complexity, Novel Problem Solving"
    },
    "TCS Digital / Prime": {
        "required_skills": ["Quantitative Aptitude", "Logical Reasoning", "Core Java", "Python", "SQL", "Data Structures"],
        "min_readiness": 65,
        "primary_focus": "Advanced Coding (Strings, Arrays), Quantitative Speed"
    },
    "Infosys / Cognizant": {
        "required_skills": ["Foundational DSA", "Aptitude & Puzzles", "Verbal Ability", "Web Basics", "SQL"],
        "min_readiness": 60,
        "primary_focus": "Pseudocode, Verbal Communication, Core Programming"
    }
}

def analyze_skill_gaps(candidate_skills: List[str], target_company: str, target_role: str) -> Dict[str, Any]:
    benchmark = COMPANY_BENCHMARKS.get(target_company, COMPANY_BENCHMARKS["Amazon"])
    required = benchmark["required_skills"]
    
    cand_lower = [s.lower() for s in candidate_skills]
    present = []
    gaps = []
    
    for req in required:
        if req.lower() in cand_lower:
            present.append(req)
        else:
            gaps.append(req)
            
    readiness = int((len(present) / max(1, len(required))) * 100)
    
    return {
        "target_company": target_company,
        "target_role": target_role,
        "overall_readiness": readiness,
        "benchmark_min_readiness": benchmark["min_readiness"],
        "primary_focus": benchmark["primary_focus"],
        "verified_skills": present,
        "critical_gaps": gaps,
        "recommended_priority_actions": [
            f"Solve 10 problems in {gaps[0]}" if gaps else "Practice mock interviews",
            f"Review {gaps[1]} core theory" if len(gaps) > 1 else "Complete 1 full-length assessment"
        ]
    }
