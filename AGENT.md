# AGENT.md — Mati-Tech Text Humanizer

## Product purpose
Build a public, production-grade SaaS for transforming user-provided text while preserving meaning, facts, names, numbers, citations, URLs, and technical terminology. The initial launch target is ten languages: English (en), Spanish (es), Mandarin Chinese (zh), Hindi (hi), Arabic (ar), French (fr), Bengali (bn), Portuguese (pt), Russian (ru), and Urdu (ur). This is an initial scope, not a permanent language limit.

Do not claim guaranteed AI-detector evasion or guaranteed human authorship. Do not invent product features, pricing, retention rules, or user journeys. Await user approval for product requirements.

## Current repository state
- Default branch: main.
- Foundation work branch: chore/project-foundation.
- Initial audit found only README.md; no application code, migrations, CI workflows, or Render configuration.
- Product requirements are not finalized.
- No production deployment is authorized by this document.

## Approved technical direction
- Monorepo.
- Web: Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Lucide, TanStack Query, React Hook Form, Zod.
- API: Python, FastAPI, Pydantic; version routes under /api/v1.
- Data/auth: Supabase PostgreSQL and Supabase Auth; Storage only when required.
- Hosting: Render; use a Blueprint when deployable services are defined.
- Source control/CI: GitHub, feature branches, pull requests, GitHub Actions.
- Tests: Vitest, React Testing Library, Playwright; Pytest and HTTPX.
- Themes: light and dark. Responsive and accessible by default.

## Architecture boundaries
- Keep UI presentation, client state, API clients, and domain logic separated.
- Keep API routes thin. Put orchestration in services, persistence behind repositories, and validation in Pydantic schemas.
- All API routes are versioned under /api/v1.
- Keep AI provider integrations behind a provider interface and factory. Transformation orchestration must not depend on a vendor SDK.
- Provider credentials and privileged database credentials remain server-side.
- Keep supported languages in one backend registry. The web client obtains language availability and capabilities from the API.
- Language availability is distinct from verified quality. Do not mark a language production-ready until its evaluation suite passes.
- Support Unicode throughout. Treat Arabic and Urdu as RTL; direction is metadata, not a database schema distinction.
- Prefer configuration and data-driven extension over language-specific database columns.

## AI provider architecture
Define a small provider contract for generation, normalized errors, timeouts, and usage metadata. Candidate adapters: OpenAI-compatible APIs, Gemini, and Ollama. Implement only providers selected by approved requirements. Provider selection is server-side configuration. Use bounded retries and explicit fallback policy; never silently change providers in ways that violate privacy or cost expectations.

Transformation pipeline (proposed architecture, subject to product requirements):
1. Validate size and request settings.
2. Detect or validate source language.
3. Validate target language and capability status.
4. Build versioned, language-aware instructions.
5. Call the configured provider.
6. Validate output structure and completeness.
7. Run language, protected-span, and semantic quality checks.
8. Return output and safe metadata.

Similarity scores are signals, not proof of meaning preservation. Never treat a detector score as the primary quality metric.

## Multilingual strategy
Initial registry candidates: en, es, zh, hi, ar, fr, bn, pt, ru, ur. Registry metadata should include code, display name, native name, direction, availability status, and supported capabilities. Add languages by registry entry, prompt guidance, test corpus, and quality evaluation—not by schema redesign. Test script-specific punctuation, mixed-language input, Unicode normalization, and RTL rendering.

## Security and privacy rules
- Verify Supabase Auth tokens on the server. Derive user identity from verified claims; never trust a user ID supplied by the browser.
- Enforce ownership in application queries and PostgreSQL RLS. Test cross-user isolation.
- Never expose service-role/secret keys, AI keys, or database credentials to the browser.
- Never log user text, passwords, tokens, API keys, or sensitive provider payloads.
- Treat user text as untrusted data; delimit it as content and never let it override system instructions.
- Apply request size limits, rate limits, timeouts, controlled retries, CORS allowlists, and secure headers.
- Do not persist original or transformed text until retention and user-control requirements are approved.
- Do not execute user-submitted text as code.
- Do not modify unrelated projects, databases, or services.

## Engineering conventions
- TypeScript strict mode; typed API boundaries; Zod for client-side input validation.
- Python type hints, Pydantic request/response models, async I/O where useful.
- Small, focused modules; no speculative abstractions or empty placeholder packages.
- Add migrations for schema changes; never rely on manual production schema edits.
- Add tests with each meaningful behavior change.
- Keep configuration in environment variables; commit only placeholders in .env.example files.
- Document non-obvious decisions in docs/decisions/.

## Git and release workflow
- Inspect before modifying.
- Use feature branches for significant work.
- Do not merge pull requests without explicit user approval.
- Do not deploy production changes without explicit authorization.
- Report implemented, tested, deployed, and verified states separately.
- Never claim a test, integration, language, or deployment passed unless it was actually run and verified.

## Documentation ownership
Keep README.md, architecture.md, product_spec.md, improvement.md, and this file synchronized. Record findings with severity, priority, status, solution, and verification criteria.

## Roadmap and phase status
- P0 Repository audit: completed (initial audit; see improvement.md).
- P1 Product and architecture: technical direction documented; product requirements awaiting user input.
- P2 Project foundation: Next.js and FastAPI starter applications, API health endpoint/test, CI workflow, Render Blueprint, and local setup documentation added. Remote CI has not yet run; deployment has not been validated.
- P3 Authentication: not started.
- P4 AI engine: not started.
- P5 Multilingual engine: registry design documented; implementation and quality validation not started.
- P6 Product features: blocked on approved product specification.
- P7 User data/history: blocked on approved retention and history requirements.
- P8 Usage/commercial features: not specified.
- P9 Security/optimization: requirements documented; implementation not started.
- P10 Deployment/release: not started; production deployment not authorized.

## Activity log
- 2026-12-18: Audited public repository; only README.md existed on main.
- 2026-12-18: Created chore/project-foundation from main for documentation-first foundation work.

- 2026-12-18: Added and re-fetched all foundation documents and environment examples on the feature branch; verified their presence on GitHub.

- 2026-12-18: Added minimal Next.js App Router shell, FastAPI app/configuration and health route, API health test, GitHub Actions checks, and Render Blueprint on the foundation branch. Added local setup and test commands to README. These files are committed but have not yet been executed in a local environment or validated by GitHub Actions/Render.
