# Mati-Tech Text Humanizer

A planned multilingual SaaS for transforming text while preserving meaning, factual details, and user intent.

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
The initial audit found only this README on the default branch. Foundation documentation is being established on `chore/project-foundation`. Application code, migrations, CI workflows, and deployment configuration are not yet present.

## Prerequisites
Planned local development prerequisites:
- Node.js LTS and a package manager (versions to be pinned when the web app is scaffolded).
- Python 3.11+ (exact supported version to be pinned with the API project).
- A Supabase project for integrated authentication/database development.
- Credentials only for the AI provider selected for local development.

## Environment
Use [apps/web/.env.example](apps/web/.env.example) and [apps/api/.env.example](apps/api/.env.example) as templates when scaffolding is added. Never commit real credentials.

## Local development and tests
Run commands will be documented after package/dependency manifests exist. Intended test stack: Vitest/React Testing Library/Playwright for web and Pytest/HTTPX for API. No application test suite exists yet.

## Deployment
Render is the planned hosting platform. A Render Blueprint will be added when service roots, build commands, start commands, and health endpoints are established. No production deployment has been performed or authorized.

## Product scope
The ten-language target is recorded in [product_spec.md](product_spec.md). It is not a claim that all ten languages are implemented or quality-certified. Product behavior remains subject to user approval.
