# AI Architecture & Provider Abstraction

## Service Boundaries
The AI service is an independent Python FastAPI microservice.

```
ai-service/app/
├── api/routes/         # REST Controllers
├── schemas/            # Pydantic Input/Output Schemas
├── services/           # Domain Business Logic (Resume, Competency, Evaluation, Recommendation)
└── providers/llm/      # Provider Abstraction Interface
    ├── base.py         # Abstract Base Class BaseLLMProvider
    └── mock_provider.py# Fallback / Development Mock Provider
```

## Provider Abstraction
All AI capabilities interact exclusively through `BaseLLMProvider` interface methods (`generate_text`, `evaluate_response`, `extract_entities`). No LLM vendor SDKs are directly instantiated inside route handlers or business logic.
