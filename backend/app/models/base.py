from typing import Optional, Any
from pydantic import BaseModel

try:
    from beanie import Document as BeanieDocument
    Document = BeanieDocument
except ImportError:
    class Document(BaseModel):
        id: Optional[str] = "mock-id-1"

        async def insert(self):
            return self

        @classmethod
        async def find_one(cls, *args, **kwargs):
            return None

        class Settings:
            name = "documents"
