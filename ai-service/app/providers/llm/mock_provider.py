from typing import Any, Dict, Optional
from app.providers.llm.base import BaseLLMProvider

class MockLLMProvider(BaseLLMProvider):
    async def generate_text(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        return f"[Mock Provider Output] Received prompt length: {len(prompt)}"

    async def evaluate_response(self, question: str, candidate_answer: str, context: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "score": 0,
            "status": "not_implemented",
            "feedback": "AI evaluation logic pending implementation",
        }

    async def extract_entities(self, text: str) -> Dict[str, Any]:
        return {
            "status": "not_implemented",
            "entities": [],
        }
