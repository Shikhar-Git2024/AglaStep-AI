# Non-Functional Requirements

1. **Performance**:
   - Application API response time < 200ms for core Node endpoints.
   - AI service evaluation latency < 3s for streaming/async evaluation steps.

2. **Security & Privacy**:
   - Secure storage of JWT credentials using environment variables.
   - File upload validation (type, size, safe path storage).
   - Zero hardcoded secrets in source code.

3. **Scalability & Decoupling**:
   - Microservice boundary separating Node backend (business logic/data) and Python AI service (NLP/ML/LLM processing).
   - Provider abstraction for LLM backends (OpenAI, Gemini, local models).
