# Contributing to AglaStep AI

Thank you for contributing to AglaStep AI - Your Personalized Path to Getting Hired.

## Development Ownership Structure

AglaStep AI is structured for collaborative multi-developer ownership:

- **Team Lead / Architect**: Overall System Architecture, Node/Express Backend, MongoDB Schemas, Authentication, API Contracts, Integration & GitHub repository management.
- **Member 1 (Resume Intelligence)**: Resume parsing, NLP extraction, skill/experience identification, Candidate Profile intelligence.
- **Member 2 (AI & Personalization Engine)**: Competency modeling, weakness detection, question selection logic, and recommendation generation.
- **Member 3 (Frontend Engineer)**: React + Vite Frontend UI, Dashboard, Resume Upload UI, Assessment UI, and Interview UI.

## Git Workflow Rules

1. **Branching Model**:
   - `main`: Production-ready, stable releases. No direct commits allowed.
   - `develop`: Integration branch for active development.
   - `feature/<feature-name>`: Topic branches for individual features targeting `develop`.

2. **Pull Requests**:
   - Every PR must target `develop`.
   - Use the Pull Request template provided in `.github/pull_request_template.md`.
   - Require review from Team Lead before merging into `develop`.

3. **Commit Messages**:
   Use standard commit prefixes:
   - `feat:` new feature
   - `fix:` bug fix
   - `docs:` documentation updates
   - `test:` adding or updating tests
   - `refactor:` code restructuring without behavior changes
   - `chore:` maintenance tasks
