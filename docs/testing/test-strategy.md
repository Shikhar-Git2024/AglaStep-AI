# Test Strategy

## Testing Layers
1. **Node Backend**: Jest & Supertest for endpoint integration tests and unit tests for services/models.
2. **AI Service**: Pytest for health check endpoints, provider abstractions, and Pydantic schema validation.
3. **Frontend**: Vitest and React Testing Library for basic component rendering and routing checks.
