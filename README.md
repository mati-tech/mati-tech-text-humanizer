# Mati-Tech Text Humanizer

A multilingual SaaS project for transforming text while preserving meaning, factual details, and user intent. The Next.js/FastAPI foundation and initial Supabase Auth code are merged into the `main` branch.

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
PR #1 is merged into `main` (merge commit `7e41b0ff13309c2f04b7d82786e7e502da28af3e`). GitHub Actions passed web lint, typecheck, production build, API Ruff, and Pytest. The repository now contains the Next.js/FastAPI foundation and initial Supabase Auth implementation. No Supabase project/database has been configured or changed, no persistent anonymous trial counter exists, and no Render deployment has been performed.

## Prerequisites
Planned local development prerequisites:
- Node.js 22 and npm.
- Python 3.11+ (exact supported version to be pinned with the API project).
- A Supabase project for integrated authentication/database development.
- Credentials only for the AI provider selected for local development.

## Environment
Use [apps/web/.env.example](apps/web/.env.example) and [apps/api/.env.example](apps/api/.env.example) as templates. Never commit real credentials.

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

GitHub Actions runs the web lint/typecheck/build and API lint/tests on pushes and pull requests. The checks for merged PR #1 passed.

## Deployment
Render is the planned hosting platform. A Render Blueprint exists, but no production deployment has been performed or authorized.

## Product scope
The ten-language target is recorded in [product_spec.md](product_spec.md). It is not a claim that all ten languages are implemented or quality-certified. Product behavior remains subject to user approval.


## Authentication
The /auth page supports Supabase email/password sign-up and sign-in. The API exposes GET /api/v1/auth/me for verified access-token identity. See AUTH_SETUP.md for required Supabase settings. The persistent anonymous trial counter is not yet implemented.


## Current implementation status

- **Merged:** project foundation, health endpoint/tests, GitHub Actions CI, Render Blueprint definition, initial Supabase SSR/email-password authentication, API JWT verification, and `/api/v1/auth/me`.
- **Verified:** PR #1 CI passed (web lint/typecheck/build; API Ruff/Pytest).
- **Not configured or implemented:** live Supabase project integration, persistent anonymous trial accounting, AI transformation engine, provider adapters, production-quality multilingual registry/evaluations, and production deployment.
- **Trial policy:** 2 or 3 successful anonymous transformations before registration; configurable server-side, proposed default 3. This policy is approved but not yet enforced by code.
