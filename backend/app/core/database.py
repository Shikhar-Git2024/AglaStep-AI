import logging
from app.core.config import settings

logger = logging.getLogger("aglastep.database")

try:
    from motor.motor_asyncio import AsyncIOMotorClient
    from beanie import init_beanie
except ImportError:
    AsyncIOMotorClient = None
    init_beanie = None

class Database:
    client = None
    db = None

db = Database()

async def connect_to_mongo():
    if not AsyncIOMotorClient or not init_beanie:
        logger.info("Motor/Beanie not installed in current environment. Running in mock/in-memory mode.")
        return

    try:
        db.client = AsyncIOMotorClient(
            settings.MONGODB_URL,
            serverSelectionTimeoutMS=2000
        )
        db.db = db.client[settings.DATABASE_NAME]
        
        # Import Beanie document models
        from app.models.user import User
        from app.models.candidate import CandidateProfile
        from app.models.resume import Resume
        from app.models.skill_gap import SkillGap
        from app.models.preparation_plan import PreparationPlan
        from app.models.question import Question
        from app.models.assessment_attempt import AssessmentAttempt
        from app.models.error_log import ErrorLog
        from app.models.dsa_problem import DsaProblem
        from app.models.interview import InterviewSession
        from app.models.performance import PerformanceRecord
        from app.models.recommendation import Recommendation

        models = [
            User,
            CandidateProfile,
            Resume,
            SkillGap,
            PreparationPlan,
            Question,
            AssessmentAttempt,
            ErrorLog,
            DsaProblem,
            InterviewSession,
            PerformanceRecord,
            Recommendation
        ]

        await init_beanie(
            database=db.db,
            document_models=models
        )
        logger.info(f"Connected to MongoDB at {settings.MONGODB_URL} - Database: {settings.DATABASE_NAME}")
    except Exception as e:
        logger.warning(f"MongoDB connection skipped or failed: {e}. Running in local API mode.")

async def close_mongo_connection():
    if db.client:
        db.client.close()
        logger.info("MongoDB connection closed.")
