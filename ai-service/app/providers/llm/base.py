from abc import ABC, abstractmethod
from typing import Any, Dict, Optional

class BaseLLMProvider(ABC):
    """
    Abstract Base Class interface for AI Provider Abstraction.
    Supports OpenAI, Gemini, Claude, Local LLMs or Mock Provider without hardcoding provider SDKs.
    """
    
    @abstractmethod
    async def generate_text(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        pass
    
    @abstractmethod
    async def evaluate_response(self, question: str, candidate_answer: str, context: Dict[str, Any]) -> Dict[str, Any]:
        pass
    
    @abstractmethod
    async def extract_entities(self, text: str) -> Dict[str, Any]:
        pass
