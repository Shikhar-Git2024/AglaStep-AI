from datetime import datetime, timezone
from pydantic import Field, EmailStr
from app.models.base import Document

class User(Document):
    email: EmailStr
    hashed_password: str
    full_name: str
    role: str = "student"
    is_active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Settings:
        name = "users"
