# AglaStep AI - Python AI Service

Independently deployable Python FastAPI microservice providing resume parsing intelligence, competency modeling, answer evaluation, and recommendation logic.

## Directory Structure
- `app/api/routes/`: FastAPI endpoint routers.
- `app/core/`: Application settings and logging configuration.
- `app/schemas/`: Pydantic data schemas.
- `app/services/`: NLP and machine learning business services.
- `app/providers/llm/`: LLM Provider abstraction layer.

## Running Locally
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Health endpoint: `GET http://localhost:8000/api/v1/health`
