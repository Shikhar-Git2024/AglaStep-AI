# AglaStep AI — Full-Stack Monorepo

> **Student Placement Preparation & Readiness Platform**  
> Unified Stack: **React (Vite) + Python FastAPI + MongoDB (Motor & Beanie)**  
> Design System: **Warm Ivory (`#FFF9F0`), Deep Navy (`#18324B`), and Teal (`#168C83`)**  
> Single Source of Truth: **`docs/wireframes/` (`index.html`, `styles.css`, `app.js`)**

---

## 1. Quickstart & Local Setup

### Prerequisites
- **Python 3.10+**
- **Node.js 18+ & npm**
- **MongoDB** (Local `mongodb://localhost:27017` or MongoDB Atlas URI)

---

### Backend (Python FastAPI)

```bash
# 1. Navigate to backend directory
cd backend

# 2. Create and activate Python virtual environment
# Windows (PowerShell):
python -m venv venv
.\venv\Scripts\Activate.ps1
# Linux / macOS:
# python -m venv venv && source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure environment
cp .env.example .env

# 5. Start FastAPI development server
uvicorn app.main:app --reload --port 8000
```

- **Interactive Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc Documentation**: [http://localhost:8000/redoc](http://localhost:8000/redoc)
- **Health Check**: [http://localhost:8000/health](http://localhost:8000/health)

---

### Frontend (React + Vite)

```bash
# 1. Open a new terminal and navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env

# 4. Start Vite development server
npm run dev
```

- **Local Application URL**: [http://localhost:5173](http://localhost:5173)

---

### Wireframe Prototype Reference

The finalized interactive wireframe is preserved inside `docs/wireframes/`:
- Simply open `docs/wireframes/index.html` in any modern web browser or serve it locally.

---

## 2. 4-Member, 11-Module Gated Workflow

To guarantee zero merge conflicts and ensure strict end-to-end quality, development follows an **11-Module Gated Pipeline**. Each team member owns their assigned vertical slice end-to-end (**React UI + FastAPI Endpoints + Python AI/Business Logic + MongoDB Persistence**). 

> **Quality Gate Policy**: Each module must pass:
> 1. Complete UI testing against `docs/wireframes/app.js`.
> 2. OpenAPI validation in Swagger (`/docs`).
> 3. Zero console/server warnings before merging and proceeding to the next sequential module.

```
┌────────────────────────────────────────────────────────────────────────┐
│                   11-MODULE GATED DELIVERY ROADMAP                     │
└────────────────────────────────────────────────────────────────────────┘
  M01 (Mem 1) ──► M02 (Mem 1) ──► M03 (Mem 2) ──► M04 (Mem 2) ──► M05 (Mem 2)
  [Landing/Auth]  [Onboarding]    [Resume Intel]  [Target Gaps]   [Dashboard]
                                                                      │
  M10 (Mem 4) ◄── M09 (Mem 4) ◄── M08 (Mem 3) ◄── M07 (Mem 3) ◄── M06 (Mem 3)
  [Interviews]    [DSA Workspace] [Aptitude/Vrb]  [Assessments]   [Smart Revision]
       │
       ▼
  M11 (Mem 4 & Mem 1) ──► [PRODUCTION DEPLOYMENT]
  [Analytics & Settings]
```

---

### Module 1: Public Landing, Role Explorer & Authentication
* **Lead Owner**: **Member 1**
* **Frontend Screens**:
  - `/`: Public Landing Page with high-contrast `STUDENT EDITION LIVE` badge and 4 uniform feature cards
  - `/explore`: Role Explorer & Company Benchmark Browser
  - `/login`: Candidate Login with JWT session persistence
  - `/forgot-password`: Password reset verification workflow
* **FastAPI Routers & Models**:
  - `app/api/v1/auth.py` (`POST /auth/register`, `POST /auth/login`, `POST /auth/forgot-password`, `GET /auth/me`)
  - `app/models/user.py` (`User` document with bcrypt password hash & role)
  - `app/core/security.py` (JWT encoding/decoding & token expiry)
* **Gated Verification**: Candidate can log in, receive a valid bearer token, and navigate with active auth state.

---

### Module 2: 6-Stage Student Onboarding & Verification
* **Lead Owner**: **Member 1**
* **Frontend Screens**:
  - `/onboarding`: 6-Stage Gated Wizard:
    1. **Account Credentials**: Full Name, College/Personal Email, Password
    2. **Student Verification**: College Name, Roll No, Institutional ID upload with live state verification (`Pending Review`, `Verified`, `Verification Unsuccessful`). **Strictly zero government IDs (Aadhaar/PAN).**
    3. **Academics**: Degree, Branch, Year, with strict numeric CGPA (0.00–10.00) or Percentage (0.00–100.00) validation
    4. **Certificates & Coursework**: Certificate verification and studied college subjects
    5. **Target Goals**: Target Company, Role, and 30/60/90-Day Horizon
    6. **Readiness Baseline & Launch**: Dynamic initial readiness score initialization
* **FastAPI Routers & Models**:
  - `app/api/v1/candidate.py` (`POST /candidate/onboarding`, `POST /candidate/verify-id`, `POST /candidate/verify-certificate`)
  - `app/models/candidate.py` (`CandidateProfile` document)
* **Gated Verification**: Onboarding submission updates the MongoDB `candidate_profiles` collection and transitions user directly to `/dashboard`.

---

### Module 3: Resume Intelligence & ATS Benchmarking
* **Lead Owner**: **Member 2**
* **Frontend Screens**:
  - `/resume/upload`: Drag-and-drop resume upload zone (PDF/DOCX)
  - `/resume/analyzing/:id`: Real-time extraction spinner with multi-stage progress
  - `/resume/results/:id`: 0–100 ATS Benchmark Score, verified technical skills, missing high-frequency keywords, and actionable SDE bullet enhancements
* **FastAPI Routers & Models**:
  - `app/api/v1/resume.py` (`POST /resume/upload`, `GET /resume/results/{id}`)
  - `app/services/resume_parser.py`: Python PDF/DOCX text extraction & canonical tech skills taxonomy matcher
  - `app/models/resume.py` (`Resume` document)
* **Gated Verification**: Uploading a resume outputs parsed skills and ATS score without blocking or server timeouts.

---

### Module 4: Target Calibration, Skill-Gap Diagnostic & Roadmap
* **Lead Owner**: **Member 2**
* **Frontend Screens**:
  - `/target`: Company calibration selector (`Amazon`, `Microsoft`, `Google`, `TCS Digital`, `Infosys`) with 30/60/90-day timeline
  - `/skill-gaps`: Matrix comparing candidate competencies against company hiring bars with Quick Checks
  - `/roadmap`: Adaptive 3-phase gated milestone preparation roadmap
* **FastAPI Routers & Models**:
  - `app/api/v1/candidate.py` (`POST /candidate/target`)
  - `app/services/gap_analyzer.py`: Benchmarking algorithm calculating overall readiness & domain gaps
  - `app/models/skill_gap.py`, `app/models/preparation_plan.py`
* **Gated Verification**: Changing target company immediately recalibrates readiness and synchronizes topbar pill across all screens.

---

### Module 5: Main Student Preparation Dashboard
* **Lead Owner**: **Member 2**
* **Frontend Screens**:
  - `/dashboard`: Consolidated workspace dashboard with:
    - Welcome banner with Target Company pill and live Readiness percentage dial
    - 3 Prioritized Tasks for Today (Diagnostic Quiz, Targeted DSA problem, SRS error review)
    - Resume summary & quick navigation shortcuts
* **FastAPI Routers & Models**:
  - Aggregation endpoint combining profile telemetry, daily tasks, and error queue
* **Gated Verification**: Dashboard renders correctly on all viewport sizes with zero layout shift and accurate live state.

---

### Module 6: Independent Smart Revision Hub & Error Log
* **Lead Owner**: **Member 3**
* **Frontend Screens**:
  - `/revision`:
    - Topic Search & Concept Cheat Sheets
    - 5-Min Rapid Drills
    - 10-Min Diagnostic Quiz with live countdown timer
    - Mistake Error Log with SRS intervals and inline `Re-test Concept` action
* **FastAPI Routers & Models**:
  - `app/api/v1/revision.py` (`GET /revision/quiz`, `GET /revision/mistakes`, `POST /revision/retest/{id}`)
  - `app/services/revision_engine.py`: SuperMemo-2 / Leitner SRS spaced repetition algorithm (1, 3, 7, 14, 30 days)
  - `app/models/error_log.py` (`ErrorLog` document)
* **Gated Verification**: Answering diagnostic questions and re-testing mistakes updates SRS interval and mastery status.

---

### Module 7: Timed Assessment Engine & OA Simulators
* **Lead Owner**: **Member 3**
* **Frontend Screens**:
  - `/assessment`: Available company assessment catalog
  - `/assessment/session/:id`: Full-screen strictly timed assessment environment with auto-submit
  - `/assessment/results/:id`: Scorecard with domain breakdown and automatic Error Log dispatch
* **FastAPI Routers & Models**:
  - `app/api/v1/assessment.py` (`GET /assessments/list`, `GET /assessments/{id}`, `POST /assessments/submit`)
  - `app/models/assessment_attempt.py`
* **Gated Verification**: Incorrectly answered questions in assessments automatically spawn entries in `error_logs`.

---

### Module 8: Quantitative Aptitude & Verbal Screening
* **Lead Owner**: **Member 3**
* **Frontend Screens**:
  - `/aptitude`: Quantitative & logical reasoning practice with mastery percentage
  - `/verbal`: Verbal ability, sentence correction, and reading comprehension passages
* **FastAPI Routers & Models**:
  - `app/api/v1/assessment.py` (Filtering questions by `domain="aptitude"` and `domain="verbal"`)
  - `app/models/question.py`
* **Gated Verification**: Practice sessions calculate topic mastery score and update domain proficiency.

---

### Module 9: DSA Problem Library & Code Workspace
* **Lead Owner**: **Member 4**
* **Frontend Screens**:
  - `/dsa`: Curated high-frequency placement problem list with topic tags and difficulty pills
  - `/dsa/:problemId`: Dual-pane coding sandbox:
    - Left pane: Problem statement, constraints, example test cases
    - Right pane: Code editor (JavaScript, Python, Java, C++) + test execution console + progressive AI hints
* **FastAPI Routers & Models**:
  - `app/api/v1/dsa.py` (`GET /dsa/problems`, `GET /dsa/problems/{slug}`, `POST /dsa/problems/{slug}/submit`)
  - `app/services/code_runner.py`: Safe test execution runner reporting status, runtime, and memory
  - `app/models/dsa_problem.py`
* **Gated Verification**: Submitting code executes test cases and updates user's solved status.

---

### Module 10: Adaptive Mock Interview Simulator
* **Lead Owner**: **Member 4**
* **Frontend Screens**:
  - `/interview`: Mock interview setup & company round selection
  - `/interview/session/:id`: Interactive conversational interview room with multi-turn AI questions
  - `/interview/feedback/:id`: Detailed rubric scorecard with technical depth, communication clarity, and strengths
* **FastAPI Routers & Models**:
  - `app/api/v1/interview.py` (`POST /interviews/start`, `POST /interviews/message`, `GET /interviews/results/{id}`)
  - `app/services/interview_evaluator.py`: AI conversation evaluator analyzing technical accuracy & trade-offs
  - `app/models/interview.py` (`InterviewSession` document)
* **Gated Verification**: Completing an interview session generates structured rubric scores and feeds weak areas into recommendations.

---

### Module 11: Analytics, Recommendations, Profile & Privacy
* **Lead Owners**: **Member 4 & Member 1**
* **Frontend Screens**:
  - `/analytics`: Longitudinal readiness trajectory curve, baseline-to-target delta, and domain heatmap
  - `/recommendations`: Prioritized actionable next steps targeting identified skill gaps
  - `/profile` & `/profile/edit`: Candidate academic and portfolio credentials
  - `/settings`: Study reminders, strict timer mode, and **Institutional Document Purge** (permanent deletion of uploaded IDs and certificates)
* **FastAPI Routers & Models**:
  - `app/api/v1/analytics.py`, `app/api/v1/recommendation.py`
  - Document purge endpoint ensuring total data privacy
* **Gated Verification**: Candidate can review trajectory, update preferences, or purge uploaded verification documents with instant UI feedback.

---

## 3. Design System & Tokens

* **Ivory Canvas**: `#FFF9F0` (surface backgrounds) and `#FFFFFF` (card surfaces)
* **Deep Navy**: `#18324B` (primary headings, dark headers, text) and `#0F1E2E` (sidebar, editor)
* **Teal Accent**: `#168C83` (primary action, active pills, badges) and `#12736B` (hover state)
* **High-Contrast Gold**: `#F2C14E` (active sprint badges, milestone indicators)
* **Status Badges**:
  - **Verified / Correct**: Emerald (`#10B981`)
  - **In Progress / SRS Due**: Amber (`#F59E0B`)
  - **Critical Gap / Error**: Coral/Red (`#EF4444`)
