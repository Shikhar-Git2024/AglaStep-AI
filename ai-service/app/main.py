from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.logging import logger

from app.api.routes import (
    health,
    resume,
    profile,
    questions,
    evaluation,
    personalization,
    recommendation,
)

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="AglaStep AI Python Microservice for NLP, Competency Profiling, and Question Generation",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API router endpoints under /api/v1
app.include_router(health.router, prefix="/api/v1", tags=["Health"])
app.include_router(resume.router, prefix="/api/v1", tags=["Resume"])
app.include_router(profile.router, prefix="/api/v1", tags=["Profile"])
app.include_router(questions.router, prefix="/api/v1", tags=["Questions"])
app.include_router(evaluation.router, prefix="/api/v1", tags=["Evaluation"])
app.include_router(personalization.router, prefix="/api/v1", tags=["Personalization"])
app.include_router(recommendation.router, prefix="/api/v1", tags=["Recommendation"])

@app.on_event("startup")
async def startup_event():
    logger.info(f"AglaStep AI Service started on port {settings.port} with AI provider: {settings.ai_provider}")
