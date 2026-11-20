from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import connect_to_mongo, close_mongo_connection

# Routers
from app.api.v1.auth import router as auth_router
from app.api.v1.candidate import router as candidate_router
from app.api.v1.resume import router as resume_router
from app.api.v1.revision import router as revision_router
from app.api.v1.dsa import router as dsa_router
from app.api.v1.interview import router as interview_router
from app.api.v1.assessment import router as assessment_router
from app.api.v1.analytics import router as analytics_router
from app.api.v1.recommendation import router as recommendation_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to MongoDB via Beanie / Motor
    await connect_to_mongo()
    yield
    # Shutdown: Close database connections
    await close_mongo_connection()

app = FastAPI(
    title=settings.APP_NAME,
    description="Unified Python FastAPI + AI Services + MongoDB backend for AglaStep AI",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root & Health check
@app.get("/", tags=["Health"])
async def root():
    return {
        "app": settings.APP_NAME,
        "version": "2.0.0",
        "status": "healthy",
        "docs_url": "/docs"
    }

@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "ok", "environment": settings.APP_ENV}

# Register API v1 Routers
API_V1_PREFIX = "/api/v1"
app.include_router(auth_router, prefix=API_V1_PREFIX)
app.include_router(candidate_router, prefix=API_V1_PREFIX)
app.include_router(resume_router, prefix=API_V1_PREFIX)
app.include_router(revision_router, prefix=API_V1_PREFIX)
app.include_router(dsa_router, prefix=API_V1_PREFIX)
app.include_router(interview_router, prefix=API_V1_PREFIX)
app.include_router(assessment_router, prefix=API_V1_PREFIX)
app.include_router(analytics_router, prefix=API_V1_PREFIX)
app.include_router(recommendation_router, prefix=API_V1_PREFIX)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=settings.PORT, reload=True)
