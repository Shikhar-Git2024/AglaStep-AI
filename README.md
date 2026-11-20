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
- Simply open `docs/wireframes/index.html` in any modern web browser or serve it locally to inspect the single source of truth for all UI layouts, animations, and states.

---

## 2. 12-Week Production Roadmap (Six 2-Week Sprints)

To deliver a production-grade platform with zero merge conflicts, development is structured into a **12-Week Roadmap across six 2-week sprints**. Each of our **4 team members** owns their assigned feature slice vertically (**React UI + FastAPI Endpoints + Python AI/Business Logic + MongoDB Models**).

> **End-of-Sprint Review Gate Policy**:  
> At the conclusion of every 2-week sprint, the team conducts a mandatory sync gate:
> 1. **Visual & Behavioral Parity**: Screen behavior must exactly match `docs/wireframes/app.js`.
> 2. **API Verification**: All endpoints must be documented and tested in Swagger UI (`/docs`).
> 3. **Persistence Audit**: Data must cleanly persist to MongoDB with validated schemas.
> 4. **No Regressions**: Zero frontend build errors (`npm run build`) and zero server warnings.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        12-WEEK PRODUCTION DELIVERY TIMELINE                            │
└────────────────────────────────────────────────────────────────────────────────────────┘
  W1–2: Sprint 1 ────► W3–4: Sprint 2 ────► W5–6: Sprint 3 ────► W7–8: Sprint 4
  [Foundation & Shells] [Onboarding & Drills] [Target & Assessments] [Roadmaps & Probing]
                                                                            │
                       W11–12: Sprint 6 ◄─── W9–10: Sprint 5 ◄──────────────┘
                       [Integration & Prod]  [Dashboard & Analytics]
```

---

### Sprint 1: Foundation, Auth, Ingestion & Core Shells (Weeks 1–2)
*Focus: Establish project skeletons, security boundaries, file ingestion, and core problem/revision registries.*

* **Member 1 (Auth & Candidate Identity)**:
  - **React UI**: Public Landing Page (`/`) with high-contrast `STUDENT EDITION LIVE` badge, 4 uniform feature cards, Role Explorer (`/explore`), Login (`/login`), and Forgot Password (`/forgot-password`).
  - **FastAPI & Logic**: JWT auth middleware, bearer token generation, password hashing utilities (`core/security.py`), and authentication router (`api/v1/auth.py`).
  - **MongoDB**: `User` collection model with role assignment and timestamp tracking.
* **Member 2 (Resume Ingestion & Parsing)**:
  - **React UI**: Resume Upload UI (`/resume/upload`) with drag-and-drop file upload zone and file size/type validation.
  - **FastAPI & Logic**: File validation, local storage handler (`uploads/resumes/`), and initial Python PDF/DOCX text extractor (`services/resume_parser.py`).
  - **MongoDB**: `Resume` collection model with file metadata, upload status, and raw text cache.
* **Member 3 (Smart Revision Shell)**:
  - **React UI**: Smart Revision Hub shell (`/revision`), Topic Search filter, and Concept Cheat Sheet drawer.
  - **FastAPI & Logic**: Topic indexing, initial curriculum seed script, and revision CRUD endpoints (`api/v1/revision.py`).
  - **MongoDB**: `Question` collection model initialized with domain categorization (`dsa`, `core_cs`, `aptitude`, `verbal`).
* **Member 4 (DSA Problem Library)**:
  - **React UI**: DSA Problem Library (`/dsa`) with difficulty pills (`Easy`, `Medium`, `Hard`) and weak-area priority filters.
  - **FastAPI & Logic**: Problem filtering and listing endpoints (`api/v1/dsa.py`) with starter code templates for JavaScript, Python, Java, and C++.
  - **MongoDB**: `DsaProblem` collection model with slug indexing, constraints, and test cases.

> **Sprint 1 Review Gate**: Candidate can register/login, upload a valid PDF/DOCX resume, browse revision cheat sheets, and filter DSA problems in the library.

---

### Sprint 2: Student Onboarding, Skill Extraction & Interactive Drills (Weeks 3–4)
*Focus: Implement the verified student onboarding flow, NLP resume skill extraction, interactive quiz timers, and the dual-pane code editor.*

* **Member 1 (6-Stage Onboarding — Stages 1–3)**:
  - **React UI**: Student Onboarding wizard (`/onboarding` Stages 1–3):
    - **Stage 1 (Account)**: Editable credentials with real-time password requirement hint.
    - **Stage 2 (Student Verification)**: College/University name, Roll number, Institutional ID file upload with simulated 1.2s verification state check (`Pending Review`, `Verified`, `Verification Unsuccessful`). **Strict privacy guarantee: zero government IDs (Aadhaar/PAN).**
    - **Stage 3 (Academics)**: Degree, Branch, Graduation year, and strict numeric validation for CGPA (0.00–10.00) or Percentage (0.00–100.00).
  - **FastAPI & Logic**: Document validation endpoints (`POST /candidate/verify-id`) and institutional ID upload handler.
  - **MongoDB**: `CandidateProfile` model storing verification status and academic records.
* **Member 2 (Resume Analysis & Skill Tagging)**:
  - **React UI**: Resume Parsing Progress view (`/resume/analyzing/:id`) with 3-stage progress feedback and Results page (`/resume/results/:id`).
  - **FastAPI & Logic**: Regex & NLP skill tagging against canonical technology taxonomy, missing keyword identification, and 0–100 ATS benchmark calculation (`resume_parser.py`).
  - **MongoDB**: Update `Resume` document with parsed skill lists, missing keywords, and ATS score.
* **Member 3 (Interactive Revision Drills & Diagnostic Quiz)**:
  - **React UI**: 5-Min Rapid Drills and 10-Min Diagnostic Quiz tab on `/revision` with active countdown timer and option selector.
  - **FastAPI & Logic**: Timed quiz question generator and answer evaluation service (`services/revision_engine.py`).
  - **MongoDB**: Seed quiz questions across OS, DBMS, and Networks in `Question` collection.
* **Member 4 (Dual-Pane DSA Code Workspace)**:
  - **React UI**: Coding Workspace (`/dsa/:problemId`) featuring problem statement pane, constraints, language dropdown, syntax editor, and console output.
  - **FastAPI & Logic**: Sandboxed code execution service (`services/code_runner.py`) running tests against testcases with runtime and memory metrics.
  - **MongoDB**: Track problem submission attempts and solved flags.

> **Sprint 2 Review Gate**: Candidate completes Stages 1–3 of onboarding, receives parsed resume ATS feedback, completes a 10-minute revision quiz, and executes code in the DSA editor with real test feedback.

---

### Sprint 3: Onboarding Completion, Target Calibration & Timed Assessments (Weeks 5–6)
*Focus: Finalize student verification, calibrate company hiring bars, deploy mistake error logs, and launch conversational mock interviews.*

* **Member 1 (6-Stage Onboarding — Stages 4–6 & Profile Persistence)**:
  - **React UI**: Complete Onboarding (`/onboarding` Stages 4–6):
    - **Stage 4 (Certificates & Subjects)**: Optional certificate upload with live verification tag + studied college subject pills.
    - **Stage 5 (Target Goals)**: Target Company (`Amazon`, `Microsoft`, `Google`, `TCS Digital`, `Infosys`), Target Role, and Timeline (`30`, `60`, `90 Days`).
    - **Stage 6 (Readiness Baseline)**: Baseline calculation and workspace launch confirmation.
  - **FastAPI & Logic**: Full profile onboarding finalizer (`POST /candidate/onboarding`) saving all 6 stages.
  - **MongoDB**: Finalized `CandidateProfile` document linked to authenticated `User`.
* **Member 2 (Target Calibration & Skill-Gap Matrix)**:
  - **React UI**: Target Alignment screen (`/target`) and Skill-Gap Diagnostic Matrix (`/skill-gaps` with Quick Check assessment triggers).
  - **FastAPI & Logic**: Benchmark comparison engine (`services/gap_analyzer.py`) computing hiring bar deltas and missing critical proficiencies.
  - **MongoDB**: `SkillGap` collection storing categorized technical and behavioral gaps.
* **Member 3 (Mistake Error Log & Assessment Hub)**:
  - **React UI**: Mistake Error Log tab on `/revision` with SRS intervals (`1d`, `3d`, `7d`, `14d`, `30d`), Re-test modal, and Assessment Catalog (`/assessment`).
  - **FastAPI & Logic**: SuperMemo-2 / Leitner spaced repetition engine (`revision_engine.py`) and assessment list router (`api/v1/assessment.py`).
  - **MongoDB**: `ErrorLog` collection model with SRS interval triggers and mastery status.
* **Member 4 (Mock Interview Setup & Conversational Room)**:
  - **React UI**: Mock Interview Landing (`/interview`) and Live Interview Room (`/interview/session/:id`) supporting Chat and simulated Voice modes with a shared scratchpad.
  - **FastAPI & Logic**: Multi-turn dialogue session initiator (`POST /interviews/start`) and message handler (`POST /interviews/message`).
  - **MongoDB**: `InterviewSession` document recording conversation turns.

> **Sprint 3 Review Gate**: New students can complete the full 6-stage onboarding, calibrate company targets, re-test missed questions in the SRS error log, and conduct an interactive mock interview.

---

### Sprint 4: Adaptive Roadmaps, Assessment Engine & AI Interview Probing (Weeks 7–8)
*Focus: Enable dynamic roadmap task completion, full-screen timed assessments with auto-submit, AI interview probing, and student profile management.*

* **Member 2 (Adaptive Milestone Roadmap)**:
  - **React UI**: Adaptive Milestone Roadmap (`/roadmap`) with 3 gated phases, interactive task completion checkboxes, and dynamic progress bar.
  - **FastAPI & Logic**: Roadmap milestone calculator (`api/v1/candidate.py`) dynamically adjusting remaining tasks based on target company timeline.
  - **MongoDB**: `PreparationPlan` collection storing phased milestones and completion status.
* **Member 3 (Active Timed Assessment Engine & Scorecard)**:
  - **React UI**: Strictly Timed Assessment Session (`/assessment/session/:id`) with warning countdown timer, question navigation palette, and Scorecard (`/assessment/results/:id`).
  - **FastAPI & Logic**: Assessment submission evaluator (`POST /assessments/submit`) that automatically dispatches every incorrect question directly into the student's `ErrorLog`.
  - **MongoDB**: `AssessmentAttempt` collection storing detailed user responses and time taken.
* **Member 4 (Adaptive Interview Probing & Feedback Scorecard)**:
  - **React UI**: Holistic Interview Feedback Scorecard (`/interview/feedback/:id`) detailing Technical Depth, Clarity, System Scalability, and Leadership scores.
  - **FastAPI & Logic**: AI interview evaluator (`services/interview_evaluator.py`) providing dynamic follow-up probes during sessions and generating structured rubric feedback.
  - **MongoDB**: Update `InterviewSession` with rubric scores, strengths, and areas for improvement.
* **Member 1 (Candidate Profile & Profile Editor)**:
  - **React UI**: Candidate Profile (`/profile` displaying verification badge, studied subjects, certificates, social handles) and Profile Editor (`/profile/edit` with photo upload and live validation).
  - **FastAPI & Logic**: Profile update router (`PUT /candidate/profile`) with input sanitization.
  - **MongoDB**: Synchronize profile updates to `CandidateProfile`.

> **Sprint 4 Review Gate**: Completing an assessment automatically logs mistakes to Smart Revision; mock interview generates structured rubric scores; candidate profile accurately reflects verified student details.

---

### Sprint 5: Unified Dashboard, Screening Modules & Longitudinal Analytics (Weeks 9–10)
*Focus: Connect the unified student preparation dashboard, aptitude/verbal screening modules, longitudinal SVG analytics, and student privacy settings.*

* **Member 2 (Main Student Preparation Dashboard)**:
  - **React UI**: Student Dashboard (`/dashboard`) aggregating live readiness percentage ring, target company pill, 3 prioritized daily tasks, and resume ATS summary strip.
  - **FastAPI & Logic**: Dashboard telemetry aggregator combining roadmap progress, daily goals, and active SRS review items.
* **Member 3 (Aptitude & Verbal Screening Modules)**:
  - **React UI**: Quantitative Aptitude (`/aptitude`) and Verbal Ability (`/verbal`) practice modules with topic cards, timed drills, and mastery progress bars.
  - **FastAPI & Logic**: Screening module question loaders and scoring calculators.
  - **MongoDB**: Topic mastery tracking linked to candidate performance.
* **Member 4 (Longitudinal Analytics & Recommendations)**:
  - **React UI**: Readiness Analytics (`/analytics` with interactive 7d/30d/All-Time SVG trajectory curve, baseline-to-target delta badge, consistency heatmap, and JSON export) and Actionable Recommendations (`/recommendations`).
  - **FastAPI & Logic**: Trajectory computation engine (`api/v1/analytics.py`) and priority recommendation dispatcher (`api/v1/recommendation.py`).
  - **MongoDB**: `PerformanceRecord` collection logging historical readiness data points.
* **Member 1 (Settings & Institutional Privacy Controls)**:
  - **React UI**: Settings screen (`/settings`) with daily reminder toggles, strict timer mode, inline password change, and **Institutional Document Purge** action.
  - **FastAPI & Logic**: Document purge endpoint permanently removing uploaded ID scans and certificate files from backend storage while retaining verification badge.
  - **MongoDB**: Update user settings and unlink purged file paths.

> **Sprint 5 Review Gate**: Dashboard displays real-time readiness aggregated from all practice modules; analytics trajectory accurately reflects study history; document purge successfully deletes files.

---

### Sprint 6: End-to-End Integration, QA & Production Deployment (Weeks 11–12)
*Focus: Full-stack cross-module testing, OpenAPI contract verification, performance optimization, and production deployment.*

* **All 4 Team Members**:
  - **Cross-Module Reactivity Verification**:
    - Changing target company on `/target` instantly recalibrates `/dashboard`, `/skill-gaps`, `/roadmap`, and Topbar pill.
    - Incorrect answers in `/assessment` or `/revision` instantly increment due counts on `/dashboard` and `/revision` Error Log.
    - Solving problems on `/dsa` immediately increments daily task counters (`2/3 Tasks Done Today`).
  - **OpenAPI & Swagger Audit**: Comprehensive audit of all routes in `http://localhost:8000/docs` ensuring strict request validation, error responses, and HTTP status codes.
  - **Design System Polish**: Pixel-perfect parity pass against `docs/wireframes/index.html` ensuring consistent Warm Ivory (`#FFF9F0`), Deep Navy (`#18324B`), and Teal (`#168C83`) styling across all screens.
  - **Build & CI/CD**: Clean production build (`npm run build` in `frontend/`), Docker containerization (`docker-compose.yml`), and deployment readiness.

> **Final Production Gate**: 100% test pass rate across all 11 modules, zero console errors, zero dead code, and full compliance with institutional privacy standards.

---

## 3. 4-Member Vertical Ownership Matrix

| Member | Primary Modules Owned | Core UI Routes | Backend Routers & Services | MongoDB Collections |
| :--- | :--- | :--- | :--- | :--- |
| **Member 1** | Module 1 (Auth), Module 2 (Onboarding), Module 11 (Profile & Settings) | `/`, `/explore`, `/login`, `/forgot-password`, `/onboarding`, `/profile`, `/profile/edit`, `/settings` | `api/v1/auth.py`, `api/v1/candidate.py`, `core/security.py` | `users`, `candidate_profiles` |
| **Member 2** | Module 3 (Resume), Module 4 (Target & Gaps), Module 5 (Dashboard) | `/resume/upload`, `/resume/analyzing/:id`, `/resume/results/:id`, `/target`, `/skill-gaps`, `/roadmap`, `/dashboard` | `api/v1/resume.py`, `services/resume_parser.py`, `services/gap_analyzer.py` | `resumes`, `skill_gaps`, `preparation_plans` |
| **Member 3** | Module 6 (Revision Hub), Module 7 (Assessments), Module 8 (Aptitude/Verbal) | `/revision`, `/assessment`, `/assessment/session/:id`, `/assessment/results/:id`, `/aptitude`, `/verbal` | `api/v1/revision.py`, `api/v1/assessment.py`, `services/revision_engine.py` | `questions`, `error_logs`, `assessment_attempts` |
| **Member 4** | Module 9 (DSA Coding), Module 10 (Mock Interviews), Module 11 (Analytics) | `/dsa`, `/dsa/:problemId`, `/interview`, `/interview/session/:id`, `/interview/feedback/:id`, `/analytics`, `/recommendations` | `api/v1/dsa.py`, `api/v1/interview.py`, `api/v1/analytics.py`, `services/code_runner.py`, `services/interview_evaluator.py` | `dsa_problems`, `interview_sessions`, `performance_records`, `recommendations` |

---

## 4. Design System & Design Tokens

* **Ivory Canvas**: `#FFF9F0` (app canvas), `#FFFFFF` (card surfaces), `#FFFDF9` (subtle cards)
* **Deep Navy**: `#18324B` (primary headings, dark topbar accents, typography) and `#0F1E2E` (code editor, terminal)
* **Teal Brand**: `#168C83` (primary brand accent, active nav tabs, action buttons) and `#12736B` (hover state)
* **Soft Teal Light**: `#E6F4F2` (badge backgrounds, active selection pills)
* **High-Contrast Gold**: `#F2C14E` (active sprint badges, milestone indicators)
* **Status Colors**:
  - **Verified / Correct**: Emerald (`#10B981`)
  - **In Progress / SRS Due**: Amber (`#F59E0B`)
  - **Critical Gap / Error**: Coral/Red (`#EF4444`)
