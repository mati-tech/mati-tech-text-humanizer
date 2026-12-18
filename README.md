# Mati-Tech Text Humanizer

A multilingual SaaS project for transforming text while preserving meaning, factual details, and user intent. The Next.js/FastAPI foundation and initial Supabase Auth integration are on the development branch.

**Initial language target:** English, Spanish, Mandarin Chinese, Hindi, Arabic, French, Bengali, Portuguese, Russian, and Urdu. The architecture is designed to add further languages through a registry and quality-evaluation process.

> Foundation stage: product features, user journeys, pricing, retention rules, and production readiness have not yet been finalized or implemented.

## Technology
- **Web:** Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui
- **API:** Python, FastAPI, Pydantic
- **Database/auth:** Supabase PostgreSQL and Supabase Auth
- **Hosting:** Render
- **CI/CD:** GitHub Actions
- **Testing:** Vitest, React Testing Library, Playwright, Pytest, HTTPX

See [AGENT.md](AGENT.md), [architecture.md](architecture.md), and [product_spec.md](product_spec.md).

## Repository status
The initial audit found only this README on the default branch. Foundation and P3 work are being developed on `chore/project-foundation` and reviewed in PR #1. The pull request is a draft and has not been merged. Application code, migrations, CI workflows, and deployment configuration are not yet present.

## Prerequisites
Planned local development prerequisites:
- Node.js LTS and a package manager (versions to be pinned when the web app is scaffolded).
- Python 3.11+ (exact supported version to be pinned with the API project).
- A Supabase project for integrated authentication/database development.
- Credentials only for the AI provider selected for local development.

## Environment
Use [apps/web/.env.example](apps/web/.env.example) and [apps/api/.env.example](apps/api/.env.example) as templates when scaffolding is added. Never commit real credentials.

## Local development

### Web
```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```
Open http://localhost:3000.

### API
```bash
cd apps/api
python -m venv .venv
# Activate the virtual environment, then:
pip install -e ".[dev]"
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```
API health check: http://localhost:8000/api/v1/health. Interactive API docs are available at http://localhost:8000/docs in development.

## Tests and checks

Web:
```bash
cd apps/web
npm run lint
npm run typecheck
npm run build
```

API:
```bash
cd apps/api
ruff check .
pytest
```

GitHub Actions runs the web lint/typecheck/build and API lint/tests on pushes and pull requests. Remote CI has not yet been confirmed green for the current phase.

## Deployment
Render is the planned hosting platform. A Render Blueprint exists, but no production deployment has been performed or authorized.

## Product scope
The ten-language target is recorded in [product_spec.md](product_spec.md). It is not a claim that all ten languages are implemented or quality-certified. Product behavior remains subject to user approval.


## Authentication
The /auth page supports Supabase email/password sign-up and sign-in. The API exposes GET /api/v1/auth/me for verified access-token identity. See AUTH_SETUP.md for required Supabase settings. The persistent anonymous trial counter is not yet implemented.
