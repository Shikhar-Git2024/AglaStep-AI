# AglaStep AI

> **"Your Personalized Path to Getting Hired."**

---

## 📌 Problem Statement

Generic interview preparation platforms treat every candidate identically, serving arbitrary lists of coding or system design questions regardless of candidate background, skill level, or target role requirements. Candidates waste valuable time practicing topics they have already mastered or studying questions irrelevant to their target companies and roles.

---

## 🎯 Project Vision

AglaStep AI is an adaptive, personalized career and interview-preparation platform designed for freshers, experienced professionals, company switchers, and candidates preparing for specialized technical roles. 

The system analyzes candidate resumes, experience levels, target companies, and target roles to construct a structured competency profile. As candidates complete assessments and practice interviews, AglaStep AI detects skill gaps, dynamically adjusts difficulty levels, and continuously updates personalized preparation roadmaps.

---

## 💡 Core Differentiator

> **AglaStep AI does not simply generate interview questions. It builds a structured candidate profile from the candidate's resume, combines it with the target company and role, evaluates actual performance, identifies skill gaps, and continuously recommends the candidate's next best preparation step.**

### Core Feedback Loop

```
Resume
  ↓
Candidate Profile
  ↓
Target Company + Target Role
  ↓
Competency Profile
  ↓
Personalized Preparation
  ↓
Assessment / Practice / Interview
  ↓
Performance Analysis
  ↓
Weakness Detection
  ↓
Recommendation
  ↓
Updated Preparation Plan
  ↺
```

---

## 👥 Target Users

1. **Freshers & Campus Graduates**: Building foundational domain competencies and role readiness.
2. **Experienced Professionals**: Targeted preparation for senior technical competency expectations.
3. **Company Switchers**: Tailored preparation aligned with specific company interview patterns and role profiles.
4. **Career Switchers**: Skill-gap analysis and guided preparation paths for transitioning roles.

---

## 🏗️ Technology Stack

- **Frontend**: React, Vite, JavaScript (JSX), Tailwind CSS, React Router, Axios, Vitest
- **Application Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, REST APIs, Jest, Supertest
- **AI Service**: Python 3.12, FastAPI, Pydantic, NumPy, Pandas, scikit-learn, Pytest, Abstraction Layer for LLM Providers
- **Database**: MongoDB
- **DevOps**: Docker, Docker Compose, Git, GitHub Actions

---

## 📁 Repository Structure

```
agla-step-ai/
│
├── frontend/             # React + Vite UI
├── backend/              # Node.js + Express API & Database models
├── ai-service/           # Python FastAPI AI & Recommendation engine
├── docs/                 # Complete architecture, research, API specs & guidelines
├── scripts/              # Setup & development scripts
├── tests/                # Global test runner suite
├── .github/              # Issue templates and PR guidelines
├── .gitignore            # Git exclusion definitions
├── .env.example          # Unified environment template
├── docker-compose.yml    # Container orchestration configuration
├── LICENSE               # MIT License
└── README.md             # Project documentation
```

---

## 🚀 Setup & Execution Instructions

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- MongoDB (running locally on port `27017` or via Docker)

### Environment Setup
Copy `.env.example` into each component folder:
```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp ai-service/.env.example ai-service/.env
cp frontend/.env.example frontend/.env
```

### Running Backend (Node.js + Express)
```bash
cd backend
npm install
npm run dev
```
Backend health check: `GET http://localhost:5000/api/v1/health`

### Running AI Service (Python FastAPI)
```bash
cd ai-service
python -m venv venv
# On Windows: venv\Scripts\activate | On Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
AI Service health check: `GET http://localhost:8000/api/v1/health`

### Running Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Access Frontend in browser: `http://localhost:5173`

### Docker Setup
```bash
docker-compose up --build
```

---

## 🧪 Testing

- **Backend Tests**: `cd backend && npm test`
- **AI Service Tests**: `cd ai-service && pytest`
- **Frontend Tests**: `cd frontend && npm test`

---

## 🔄 Git Workflow & Team Responsibilities

- `main`: Stable release branch (Protected).
- `develop`: Integration branch for active features.
- `feature/<name>`: Topic development branches.

### Development Ownership
- **Team Lead**: Architecture, Express Backend, MongoDB, Authentication, API Contracts, Integration.
- **Member 1 (Resume Intelligence)**: Resume extraction, NLP, skill/experience profiling.
- **Member 2 (AI Engine)**: Competency profiling, weakness detection, question engine & recommendations.
- **Member 3 (Frontend)**: React UI components, routing, preparation dashboard, assessment & interview interfaces.

---

## 🗺️ Roadmap & Future Scope

- **Phase 1 (Foundation)**: Core project structure, database models, health endpoints, provider abstractions, documentation.
- **Phase 2 (Candidate Profiling & Resume Parsing)**: NLP resume parser and competency mapping engine.
- **Phase 3 (Personalized Engine)**: Target company/role alignment, weakness detection, adaptive preparation planning.
- **Phase 4 (Interview Engine & Analytics)**: Real-time adaptive practice interview sessions with scoring.
