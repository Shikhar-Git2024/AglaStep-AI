# Data Flow Specification

1. **Resume Processing Flow**:
   - User uploads resume file via Frontend → Node Backend (`/api/v1/resumes/upload`)
   - Node Backend saves metadata and calls Python AI Service (`/api/v1/resume/analyze`)
   - AI Service parses skills, experience, projects, and returns structured Candidate Profile JSON.
   - Node Backend stores profile in MongoDB and updates Candidate state.

2. **Adaptive Practice & Personalization Flow**:
   - Candidate selects target company and target role.
   - AI Service computes Skill Gaps (Candidate Competency vs Role Competency Requirements).
   - Question Engine retrieves/generates targeted questions for high-priority skill gap areas.
   - Candidate submits answer → AI Service evaluates answer and updates Performance History.
   - Recommendation Engine recalculates weak areas and updates Preparation Plan.
