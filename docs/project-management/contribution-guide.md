# Contribution Guide & Developer Ownership

AglaStep AI is structured for clean parallel work across four team members:

1. **Team Lead / Architect**:
   - `backend/` microservice & database schemas
   - Repository workflows, CI/CD, docker orchestration

2. **Member 1 (Resume Intelligence)**:
   - `ai-service/app/services/resume/`
   - `ai-service/app/api/routes/resume.py`

3. **Member 2 (AI & Personalization)**:
   - `ai-service/app/services/competency/`, `personalization/`, `recommendation/`
   - `ai-service/app/providers/llm/`

4. **Member 3 (Frontend)**:
   - `frontend/src/` components, pages, services, layouts
