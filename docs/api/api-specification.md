# API Specification

Base Path: `/api/v1`

## Health Check
- `GET /health` -> `{ "status": "ok", "service": "agla-step-ai-backend" }`

## Authentication
- `POST /auth/register` -> Register user account
- `POST /auth/login` -> Authenticate and issue JWT token

## Candidate Profile & Target
- `GET /candidates/me` -> Fetch current candidate profile
- `PUT /candidates/me` -> Update candidate profile
- `POST /candidates/target` -> Set target company and role
- `GET /candidates/target` -> Get current target selection

## Resume Management
- `POST /resumes/upload` -> Upload resume file
- `GET /resumes/:id` -> Get resume metadata and analysis status

## Companies & Roles
- `GET /companies` -> List target companies
- `GET /companies/:id` -> Fetch company details
- `GET /roles` -> List target roles
- `GET /roles/:id` -> Fetch role details

## Preparation & Recommendations
- `GET /preparation` -> Fetch personalized preparation plan
- `GET /recommendations` -> Get recommended study & practice items

## Question Engine
- `POST /questions/generate` -> Trigger question selection/generation

## Assessments
- `POST /assessments` -> Start new assessment session
- `POST /assessments/:id/submit` -> Submit assessment answers

## Interview Sessions
- `POST /interviews` -> Start mock interview session
- `POST /interviews/:id/answer` -> Submit interview answer for evaluation
