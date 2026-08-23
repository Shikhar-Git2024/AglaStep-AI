# AglaStep AI Backend

Node.js + Express REST API server providing user management, candidate profiling, assessment tracking, and HTTP integration with Python AI service.

## Architecture
- `src/config/`: Environment and database configuration.
- `src/controllers/`: Thin handlers delegating to business logic services.
- `src/services/`: Core business logic and HTTP AI client.
- `src/models/`: Mongoose schemas.
- `src/routes/`: Express endpoint definitions.
- `src/middleware/`: JWT authentication, file upload, error handling.

## Running locally
```bash
npm install
npm run dev
```
Health endpoint: `GET /api/v1/health`
